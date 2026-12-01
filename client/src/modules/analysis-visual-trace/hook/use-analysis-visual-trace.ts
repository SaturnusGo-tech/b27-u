import {useMutation, useQuery} from "@tanstack/react-query";
import {useCallback, useEffect, useRef, useState} from "react";

import type {
  AnalysisVisualTraceFrameMetadata,
  AnalysisVisualTraceSnapshot,
  AnalysisVisualTraceStreamStatus,
} from "@/modules/analysis-visual-trace/domain/analysis-visual-trace.types";
import {
  createAnalysisVisualTraceStreamToken,
  getAnalysisVisualTraceFrame,
  getAnalysisVisualTraceSnapshot,
  startAnalysisVisualTrace,
} from "@/modules/analysis-visual-trace/repository/analysis-visual-trace.repository";
import {buildApiWebSocketUrl} from "@/shared/config/api-base-url/api-base-url";

export type UseAnalysisVisualTraceResult = Readonly<{
  isOpen: boolean;
  isLoading: boolean;
  snapshot: AnalysisVisualTraceSnapshot | null;
  streamUrl: string | null;
  streamStatus: AnalysisVisualTraceStreamStatus;
  streamMetadata: AnalysisVisualTraceFrameMetadata | null;
  fallbackFrameObjectUrl: string | null;
  isFrameStale: boolean;
  hasFrameError: boolean;
  isStarting: boolean;
  onToggleOpen: () => void;
  onClose: () => void;
  onStart: () => void;
  onFrameSettled: () => void;
  onStreamStatus: (status: AnalysisVisualTraceStreamStatus) => void;
  onStreamMetadata: (metadata: AnalysisVisualTraceFrameMetadata | null) => void;
}>;

const SNAPSHOT_REFETCH_INTERVAL_MS = 1000;
const FRAME_STALE_TIMEOUT_MS = 6000;

export function useAnalysisVisualTrace(
  sessionId: string | null,
): UseAnalysisVisualTraceResult {
  const [isOpen, setIsOpen] = useState(false);
  const [streamUrl, setStreamUrl] = useState<string | null>(null);
  const [streamStatus, setStreamStatus] = useState<AnalysisVisualTraceStreamStatus>("idle");
  const [streamMetadata, setStreamMetadata] = useState<AnalysisVisualTraceFrameMetadata | null>(null);
  const [fallbackFrameObjectUrl, setFallbackFrameObjectUrl] = useState<string | null>(null);
  const [hasFrameError, setHasFrameError] = useState(false);
  const [isFrameStale, setIsFrameStale] = useState(false);
  const lastAutoStartSessionRef = useRef<string | null>(null);
  const actionFrameVersionRef = useRef<number>(0);
  const currentFallbackFrameRef = useRef<string | null>(null);
  const reconnectTimerRef = useRef<number | null>(null);
  const isOpenRef = useRef(isOpen);
  const sessionIdRef = useRef(sessionId);

  const query = useQuery({
    queryKey: ["analysis-visual-trace", sessionId],
    queryFn: () => getAnalysisVisualTraceSnapshot(sessionId ?? ""),
    enabled: isOpen && Boolean(sessionId),
    refetchInterval: isOpen ? SNAPSHOT_REFETCH_INTERVAL_MS : false,
  });

  const snapshot = query.data ?? null;

  const clearReconnectTimer = useCallback(() => {
    if (reconnectTimerRef.current === null) return;
    window.clearTimeout(reconnectTimerRef.current);
    reconnectTimerRef.current = null;
  }, []);

  const {mutate: requestStreamTokenMutate, isPending: isStreamTokenPending} = useMutation({
    mutationFn: () => createAnalysisVisualTraceStreamToken(sessionId ?? ""),
    onSuccess: (token) => {
      if (!isOpenRef.current || token.sessionId !== sessionIdRef.current) return;
      clearReconnectTimer();
      setStreamUrl(buildApiWebSocketUrl(token.streamPath));
    },
    onError: () => {
      if (!isOpenRef.current) return;
      setStreamUrl(null);
      setStreamStatus("error");
    },
  });

  const requestStreamToken = useCallback(() => {
    if (!sessionId || !isOpenRef.current || isStreamTokenPending) return;
    clearReconnectTimer();
    requestStreamTokenMutate();
  }, [clearReconnectTimer, isStreamTokenPending, requestStreamTokenMutate, sessionId]);

  const {mutate: startMutate, isPending: isStartPending} = useMutation({
    mutationFn: () => startAnalysisVisualTrace(sessionId ?? ""),
    onSuccess: (nextSnapshot) => {
      void query.refetch();
      lastAutoStartSessionRef.current = nextSnapshot.sessionId;
      if (isOpenRef.current && nextSnapshot.running) requestStreamToken();
    },
  });

  const startTrace = useCallback(() => {
    if (sessionId) startMutate();
  }, [sessionId, startMutate]);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    sessionIdRef.current = sessionId;
  }, [sessionId]);

  useEffect(() => {
    if (!isOpen || !sessionId || !snapshot?.available) return;
    if (snapshot.state !== "idle" && snapshot.state !== "stopped") return;
    if (lastAutoStartSessionRef.current === sessionId) return;
    lastAutoStartSessionRef.current = sessionId;
    startTrace();
  }, [isOpen, sessionId, snapshot?.available, snapshot?.state, startTrace]);

  useEffect(() => {
    if (!isOpen || !sessionId || !snapshot?.running) return;
    if (streamUrl || isStreamTokenPending) return;
    requestStreamToken();
  }, [isOpen, isStreamTokenPending, requestStreamToken, sessionId, snapshot?.running, streamUrl]);

  const currentAction = snapshot?.currentAction ?? null;
  const currentTaskKey = snapshot?.currentTaskKey ?? null;
  const frameVersion = snapshot?.frameVersion ?? 0;

  useEffect(() => {
    if (!isOpen) return;
    actionFrameVersionRef.current = frameVersion;
    setIsFrameStale(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, currentAction, currentTaskKey]);

  useEffect(() => {
    if (frameVersion > actionFrameVersionRef.current || streamMetadata) {
      setIsFrameStale(false);
    }
  }, [frameVersion, streamMetadata]);

  useEffect(() => {
    if (!isFrameStale) return undefined;
    const timer = setTimeout(
      () => setIsFrameStale(false),
      FRAME_STALE_TIMEOUT_MS,
    );
    return () => clearTimeout(timer);
  }, [isFrameStale, frameVersion]);

  useEffect(() => {
    let cancelled = false;
    const frameUrl = snapshot?.frameUrl;
    const needsFallbackFrame =
      !streamUrl || streamStatus === "closed" || streamStatus === "error";

    if (!isOpen || !sessionId || !needsFallbackFrame || !frameUrl || snapshot.frameVersion <= 0) {
      return undefined;
    }

    setHasFrameError(false);

    getAnalysisVisualTraceFrame(frameUrl)
      .then((blob) => {
        if (cancelled) return;
        const nextUrl = URL.createObjectURL(blob);
        const image = new Image();
        image.onload = () => {
          if (cancelled) {
            URL.revokeObjectURL(nextUrl);
            return;
          }

          const previous = currentFallbackFrameRef.current;
          currentFallbackFrameRef.current = nextUrl;
          setFallbackFrameObjectUrl(nextUrl);
          if (previous) URL.revokeObjectURL(previous);
        };
        image.onerror = () => {
          URL.revokeObjectURL(nextUrl);
          if (!cancelled) setHasFrameError(true);
        };
        image.src = nextUrl;
      })
      .catch(() => {
        if (!cancelled) setHasFrameError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, sessionId, snapshot?.frameUrl, snapshot?.frameVersion, streamStatus, streamUrl]);

  const onStreamStatus = useCallback((status: AnalysisVisualTraceStreamStatus) => {
    if (!isOpenRef.current && (status === "closed" || status === "error")) return;

    setStreamStatus(status);

    if (status === "connecting" || status === "open") {
      clearReconnectTimer();
      return;
    }

    if (status !== "closed" && status !== "error") return;
    if (!isOpenRef.current || reconnectTimerRef.current !== null) return;

    reconnectTimerRef.current = window.setTimeout(() => {
      reconnectTimerRef.current = null;
      setStreamUrl(null);
    }, 700);
  }, [clearReconnectTimer]);

  const onStreamMetadata = useCallback((metadata: AnalysisVisualTraceFrameMetadata | null) => {
    setStreamMetadata(metadata);
  }, []);

  const onFrameSettled = useCallback(() => undefined, []);

  const closePanel = useCallback(() => {
    clearReconnectTimer();
    isOpenRef.current = false;
    setIsOpen(false);
    setStreamUrl(null);
    setStreamStatus("idle");
  }, [clearReconnectTimer]);

  const toggleOpen = useCallback(() => {
    setIsOpen((current) => {
      if (current) {
        clearReconnectTimer();
        isOpenRef.current = false;
        setStreamUrl(null);
        setStreamStatus("idle");
      } else if (sessionId && lastAutoStartSessionRef.current !== sessionId) {
        isOpenRef.current = true;
        lastAutoStartSessionRef.current = sessionId;
        startMutate();
      } else {
        isOpenRef.current = true;
      }
      return !current;
    });
  }, [clearReconnectTimer, sessionId, startMutate]);

  useEffect(
    () => () => {
      if (currentFallbackFrameRef.current) URL.revokeObjectURL(currentFallbackFrameRef.current);
      currentFallbackFrameRef.current = null;
      setFallbackFrameObjectUrl(null);
      if (reconnectTimerRef.current !== null) {
        window.clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }
    },
    [],
  );

  useEffect(() => {
    lastAutoStartSessionRef.current = null;
    actionFrameVersionRef.current = 0;
    setIsFrameStale(false);
    setStreamUrl(null);
    setStreamStatus("idle");
    setStreamMetadata(null);
    if (currentFallbackFrameRef.current) URL.revokeObjectURL(currentFallbackFrameRef.current);
    currentFallbackFrameRef.current = null;
    setFallbackFrameObjectUrl(null);
  }, [sessionId]);

  return {
    isOpen,
    isLoading: query.isLoading,
    snapshot,
    streamUrl,
    streamStatus,
    streamMetadata,
    fallbackFrameObjectUrl,
    isFrameStale,
    hasFrameError,
    isStarting: isStartPending || isStreamTokenPending || snapshot?.state === "starting",
    onToggleOpen: toggleOpen,
    onClose: closePanel,
    onStart: startTrace,
    onFrameSettled,
    onStreamStatus,
    onStreamMetadata,
  };
}
