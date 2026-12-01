import {useQuery} from "@tanstack/react-query";
import {useEffect, useMemo, useRef, useState} from "react";

import {
  ANALYSIS_PROGRESS_STAGE_FILTER_ALL,
  ANALYSIS_PROGRESS_STATUS_FILTER_ALL,
} from "@/modules/analysis-session/constants";
import type {AnalysisSession} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";
import type {
  ProgressEvent,
  ProgressStreamState,
} from "@/modules/analysis-session/domain/progress-event/progress-event.types";
import {getAnalysisSession} from "@/modules/analysis-session/repository/analysis-session-status/analysis-session-status.repository";
import {subscribeToAnalysisProgress} from "@/modules/analysis-session/repository/analysis-session-stream/analysis-session-stream.repository";
import {
  filterProgressEvents,
  getProgressEventsForListing,
} from "@/modules/analysis-session/service/filter-progress-events/filter-progress-events.service";
import {mergeProgressEvent} from "@/modules/analysis-session/service/progress-event-merge/progress-event-merge.service";
import {getSessionProgressValue} from "@/modules/analysis-session/service/session-progress-value/session-progress-value.service";
import {isTerminalSessionStatus} from "@/modules/analysis-session/service/terminal-session-status/terminal-session-status.service";

export type AnalysisWorkflowRuntimeState = Readonly<{
  session: AnalysisSession | null;
  events: readonly ProgressEvent[];
  latestEvent: ProgressEvent | null;
  progressValue: number;
  streamState: ProgressStreamState;
  isLoading: boolean;
  isRunning: boolean;
}>;

export function useAnalysisWorkflowRuntime(
  sessionId: string | null | undefined,
): AnalysisWorkflowRuntimeState {
  const latestSequence = useRef(0);
  const [events, setEvents] = useState<ProgressEvent[]>([]);
  const [streamState, setStreamState] =
    useState<ProgressStreamState>("closed");

  const query = useQuery({
    queryKey: ["analysis-session", sessionId],
    queryFn: () => getAnalysisSession(sessionId ?? ""),
    enabled: Boolean(sessionId),
    refetchInterval: (state) => {
      const session = state.state.data;

      return session && isTerminalSessionStatus(session.status)
        ? false
        : 2_000;
    },
  });

  useEffect(() => {
    latestSequence.current = 0;
    setEvents([]);
    setStreamState(sessionId ? "connecting" : "closed");
  }, [sessionId]);

  const session = query.data ?? null;
  const shouldStream =
    Boolean(sessionId) &&
    (!session || !isTerminalSessionStatus(session.status));

  useEffect(() => {
    if (!sessionId || !shouldStream) {
      return undefined;
    }

    return subscribeToAnalysisProgress({
      sessionId,
      afterSequence: latestSequence.current,
      onEvent: (event) => {
        latestSequence.current = Math.max(
          latestSequence.current,
          event.sequence,
        );
        setEvents((current) => mergeProgressEvent(current, event));
      },
      onStateChange: setStreamState,
    });
  }, [sessionId, shouldStream]);

  const visibleEvents = useMemo(
    () =>
      filterProgressEvents({
        events: getProgressEventsForListing(events),
        searchValue: "",
        statusFilter: ANALYSIS_PROGRESS_STATUS_FILTER_ALL,
        stageFilter: ANALYSIS_PROGRESS_STAGE_FILTER_ALL,
      }),
    [events],
  );
  const latestEvent = visibleEvents.at(-1) ?? null;
  const progressValue = session
    ? getSessionProgressValue(session.stage, session.status, [])
    : visibleEvents.length > 0
      ? 8
      : 0;

  return {
    session,
    events: visibleEvents,
    latestEvent,
    progressValue,
    streamState,
    isLoading: query.isLoading,
    isRunning:
      Boolean(sessionId) &&
      (!session || session.status === "created" || session.status === "running"),
  };
}
