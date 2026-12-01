import {Play, Xmark} from "@gravity-ui/icons";
import {Button, Icon, Loader, Text} from "@gravity-ui/uikit";
import {Eye, MousePointerClick, PictureInPicture2} from "lucide-react";
import {useCallback, useEffect, useMemo, useRef, useState} from "react";
import type {CSSProperties, Dispatch, MutableRefObject, SetStateAction} from "react";

import sovaLogo from "@/shared/assets/brand/logo/sova.png";
import {useAnalysisVisualTrace} from "@/modules/analysis-visual-trace/hook/use-analysis-visual-trace";
import {useTraceDrag} from "@/modules/analysis-visual-trace/hook/use-trace-drag";
import {
  VisualTraceCanvas,
  type VisualTraceCanvasHandle,
} from "@/modules/analysis-visual-trace/ui/visual-trace-canvas";
import "@/modules/analysis-visual-trace/styles/analysis-visual-trace.css";

type AnalysisVisualTraceControlProps = Readonly<{
  sessionId: string;
}>;

type PictureInPictureDocument = Document & Readonly<{
  pictureInPictureEnabled?: boolean;
  pictureInPictureElement?: Element | null;
  exitPictureInPicture?: () => Promise<void>;
}>;

type PictureInPictureVideoElement = HTMLVideoElement & {
  autoPictureInPicture?: boolean;
  disablePictureInPicture?: boolean;
  requestPictureInPicture?: () => Promise<unknown>;
};

type DocumentPictureInPictureController = Readonly<{
  requestWindow: (options?: Readonly<{
    disallowReturnToOpener?: boolean;
    height?: number;
    width?: number;
  }>) => Promise<Window>;
}>;

type DocumentPictureInPictureWindow = Window & Readonly<{
  documentPictureInPicture?: DocumentPictureInPictureController;
}>;

export function AnalysisVisualTraceControl(props: AnalysisVisualTraceControlProps) {
  const trace = useAnalysisVisualTrace(props.sessionId);
  const drag = useTraceDrag();
  const canvasHandleRef = useRef<VisualTraceCanvasHandle | null>(null);
  const pipVideoRef = useRef<HTMLVideoElement | null>(null);
  const pipCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pipWindowRef = useRef<Window | null>(null);
  const pipAnimationFrameRef = useRef<number | null>(null);
  const isPictureInPictureActiveRef = useRef(false);
  const canUsePictureInPictureRef = useRef(false);
  const pipLabelRef = useRef<PictureInPictureLabel>({
    action: "SOVA готовит браузерный поток",
    surface: "Агент Совы",
    taskKey: null,
  });
  const [isThoughtsExpanded, setIsThoughtsExpanded] = useState(false);
  const [isPictureInPictureSupported, setIsPictureInPictureSupported] = useState(false);
  const [isPictureInPictureActive, setIsPictureInPictureActive] = useState(false);
  const [isPanelHiddenByPictureInPicture, setIsPanelHiddenByPictureInPicture] = useState(false);
  const [pictureInPictureError, setPictureInPictureError] = useState<string | null>(null);
  const [viewportSize, setViewportSize] = useState({width: 0, height: 0});
  const snapshot = trace.snapshot;
  const isUnavailable = snapshot?.available === false;
  const pictureInPictureLabel = useMemo(
    () => createPictureInPictureLabel(trace),
    [trace],
  );
  const canUsePictureInPicture =
    isPictureInPictureSupported &&
    trace.isOpen &&
    !isUnavailable &&
    (trace.streamUrl !== null || trace.fallbackFrameObjectUrl !== null);
  const expandedGeometry = useMemo(
    () => calculateExpandedGeometry({
      asideLeftBound: drag.leftBound,
      viewportHeight: viewportSize.height,
      viewportWidth: viewportSize.width,
    }),
    [drag.leftBound, viewportSize.height, viewportSize.width],
  );

  const panelStyle = isThoughtsExpanded
    ? {
        "--analysis-visual-trace-expanded-height": `${expandedGeometry.height}px`,
        "--analysis-visual-trace-expanded-left": `${expandedGeometry.left}px`,
        "--analysis-visual-trace-expanded-top": `${expandedGeometry.top}px`,
        "--analysis-visual-trace-expanded-width": `${expandedGeometry.width}px`,
      } as CSSProperties
    : drag.position
      ? {top: drag.position.y, left: drag.position.x, right: "auto"}
      : undefined;
  const panelClassName = [
    "analysis-visual-trace__panel",
    drag.isDragging ? "analysis-visual-trace__panel_dragging" : null,
    isThoughtsExpanded ? "analysis-visual-trace__panel_expanded" : null,
    isPanelHiddenByPictureInPicture ? "analysis-visual-trace__panel_pip-hidden" : null,
  ].filter(Boolean).join(" ");
  const headerClassName = [
    "analysis-visual-trace__header",
    drag.isDragging ? "analysis-visual-trace__header_dragging" : null,
    isThoughtsExpanded ? "analysis-visual-trace__header_expanded" : null,
  ].filter(Boolean).join(" ");

  const stopPictureInPicture = useCallback(async () => {
    const pipDocument = document as PictureInPictureDocument;
    const video = pipVideoRef.current as PictureInPictureVideoElement | null;

    if (video && pipDocument.pictureInPictureElement === video) {
      await pipDocument.exitPictureInPicture?.().catch(() => undefined);
    }

    cleanupPictureInPicture({
      animationFrameRef: pipAnimationFrameRef,
      pipWindowRef,
      videoRef: pipVideoRef,
      onActiveChange: setIsPictureInPictureActive,
    });
  }, []);

  const startCurrentPictureInPicture = useCallback(async (options?: Readonly<{
    silent?: boolean;
  }>) => {
    if (isPictureInPictureActiveRef.current) return true;
    if (!canUsePictureInPictureRef.current) {
      if (!options?.silent) {
        setPictureInPictureError("Дождись первого кадра трансляции");
      }
      return false;
    }

    try {
      await startPictureInPicture({
        sourceCanvas: canvasHandleRef.current?.getCanvas() ?? null,
        videoRef: pipVideoRef,
        pipCanvasRef,
        pipWindowRef,
        animationFrameRef: pipAnimationFrameRef,
        labelRef: pipLabelRef,
        onActiveChange: setIsPictureInPictureActive,
      });
      setPictureInPictureError(null);
      setIsPanelHiddenByPictureInPicture(true);
      return true;
    } catch (error) {
      if (!options?.silent) {
        setPictureInPictureError(resolvePictureInPictureError(error));
      }
      return false;
    }
  }, []);

  const handleHeaderPointerDown = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if ((event.target as HTMLElement).closest("button")) return;
      if (!isThoughtsExpanded) {
        drag.onHandlePointerDown(event);
        return;
      }

      const {clientX, clientY} = event;
      setIsThoughtsExpanded(false);
      window.requestAnimationFrame(() => drag.snapToPoint(clientX, clientY));
    },
    [drag, isThoughtsExpanded],
  );

  const handleClose = useCallback(() => {
    void stopPictureInPicture();
    setIsThoughtsExpanded(false);
    setIsPanelHiddenByPictureInPicture(false);
    trace.onClose();
  }, [stopPictureInPicture, trace]);

  const handleTogglePictureInPicture = useCallback(async () => {
    setPictureInPictureError(null);

    if (isPictureInPictureActive) {
      await stopPictureInPicture();
      return;
    }

    await startCurrentPictureInPicture();
  }, [isPictureInPictureActive, startCurrentPictureInPicture, stopPictureInPicture]);

  useEffect(() => {
    const updateViewportSize = () => {
      setViewportSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateViewportSize();
    window.addEventListener("resize", updateViewportSize);

    return () => window.removeEventListener("resize", updateViewportSize);
  }, []);

  useEffect(() => {
    const probe = document.createElement("canvas");
    const documentPip = (window as DocumentPictureInPictureWindow).documentPictureInPicture;
    setIsPictureInPictureSupported(
      Boolean(documentPip?.requestWindow) ||
        (typeof probe.captureStream === "function" &&
          Boolean((document as PictureInPictureDocument).pictureInPictureEnabled)),
    );
  }, []);

  useEffect(() => {
    pipLabelRef.current = pictureInPictureLabel;
  }, [pictureInPictureLabel]);

  useEffect(() => {
    isPictureInPictureActiveRef.current = isPictureInPictureActive;
  }, [isPictureInPictureActive]);

  useEffect(() => {
    canUsePictureInPictureRef.current = canUsePictureInPicture;
  }, [canUsePictureInPicture]);

  useEffect(() => {
    if (!isPictureInPictureActive) {
      setIsPanelHiddenByPictureInPicture(false);
    }
  }, [isPictureInPictureActive]);

  useEffect(() => {
    const tryAutoPictureInPicture = () => {
      if (!trace.isOpen) return;
      if (isPictureInPictureActiveRef.current) return;
      if (!canUsePictureInPictureRef.current) return;
      void startCurrentPictureInPicture({silent: true});
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        tryAutoPictureInPicture();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", tryAutoPictureInPicture);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", tryAutoPictureInPicture);
    };
  }, [startCurrentPictureInPicture, trace.isOpen]);

  useEffect(
    () => () => {
      void stopPictureInPicture();
    },
    [stopPictureInPicture],
  );

  useEffect(() => {
    if (!trace.isOpen && isPictureInPictureActive) {
      void stopPictureInPicture();
    }
  }, [isPictureInPictureActive, stopPictureInPicture, trace.isOpen]);

  return (
    <div className="analysis-visual-trace">
      <button
        type="button"
        aria-label="Стриминг агента SOVA"
        title="Стриминг агента SOVA"
        className="analysis-visual-trace__trigger"
        onClick={
          isPanelHiddenByPictureInPicture
            ? () => setIsPanelHiddenByPictureInPicture(false)
            : trace.onToggleOpen
        }
      >
        <Eye size={20} strokeWidth={2} aria-hidden="true" />
      </button>

      {trace.isOpen ? (
        <aside
          ref={drag.panelRef}
          className={panelClassName}
          style={panelStyle}
        >
          <header
            className={headerClassName}
            onPointerDown={handleHeaderPointerDown}
          >
            <div className="analysis-visual-trace__title-copy">
              <span className="analysis-visual-trace__drag-grip" aria-hidden="true" />
              <Text as="h2" variant="subheader-1" className="analysis-visual-trace__title">
                Наблюдение агента
              </Text>
            </div>

            <div className="analysis-visual-trace__actions">
              {snapshot?.running ? (
                <>
                  <button
                    type="button"
                    className="analysis-visual-trace__pip-action"
                    aria-label={
                      isPictureInPictureActive
                        ? "Закрыть плавающий плеер SOVA"
                        : "Открыть плавающий плеер SOVA"
                    }
                    title={
                      pictureInPictureError ??
                      (canUsePictureInPicture
                        ? "Плавающий плеер"
                        : "Picture-in-Picture недоступен в этом браузере")
                    }
                    disabled={!canUsePictureInPicture && !isPictureInPictureActive}
                    data-active={isPictureInPictureActive ? "true" : "false"}
                    data-error={pictureInPictureError ? "true" : "false"}
                    onClick={handleTogglePictureInPicture}
                  >
                    <PictureInPicture2 size={16} strokeWidth={1.9} aria-hidden="true" />
                  </button>
                  {pictureInPictureError ? (
                    <Text
                      as="span"
                      variant="caption-2"
                      className="analysis-visual-trace__pip-error"
                    >
                      {pictureInPictureError}
                    </Text>
                  ) : null}
                  <button
                    type="button"
                    className="analysis-visual-trace__thoughts-header-action"
                    aria-label={
                      isThoughtsExpanded
                        ? "Скрыть мысли Совы"
                        : "Транслировать мысли Совы"
                    }
                    onClick={() => setIsThoughtsExpanded((current) => !current)}
                  >
                    <span>
                      {isThoughtsExpanded ? "Скрыть мысли Совы" : "Транслировать мысли Совы"}
                    </span>
                    <MousePointerClick size={15} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </>
              ) : (
                <Button
                  size="s"
                  view="flat"
                  title="Запустить"
                  aria-label="Запустить наблюдение агента"
                  loading={trace.isStarting}
                  disabled={isUnavailable}
                  onClick={trace.onStart}
                >
                  <Icon data={Play} size={14} />
                </Button>
              )}

              <Button
                size="s"
                view="flat"
                title="Скрыть"
                aria-label="Скрыть наблюдение агента"
                onClick={handleClose}
              >
                <Icon data={Xmark} size={14} />
              </Button>
            </div>
          </header>

          <div className="analysis-visual-trace__viewport">
            {snapshot?.state === "finishing" ? (
              <div className="analysis-visual-trace__finishing">
                <img
                  src={sovaLogo}
                  alt="Sova"
                  className="analysis-visual-trace__finishing-logo"
                />
                <Loader size="m" />
                <Text
                  as="span"
                  variant="body-2"
                  className="analysis-visual-trace__finishing-text"
                >
                  {resolveFinishingLabel(snapshot)}
                </Text>
              </div>
            ) : trace.streamUrl || trace.fallbackFrameObjectUrl ? (
              <div className="analysis-visual-trace__frames">
                <VisualTraceCanvas
                  ref={canvasHandleRef}
                  streamUrl={trace.streamUrl}
                  fallbackFrameObjectUrl={trace.fallbackFrameObjectUrl}
                  fit="contain"
                  className="analysis-visual-trace__canvas"
                  onStatus={trace.onStreamStatus}
                  onMetadata={trace.onStreamMetadata}
                />
                <TraceActionOverlay
                  trace={trace}
                  expanded={isThoughtsExpanded}
                />
                {!trace.streamMetadata && !trace.fallbackFrameObjectUrl ? (
                  <div className="analysis-visual-trace__stream-waiting">
                    <Loader size="m" />
                    <Text as="span" variant="body-2" color="secondary">
                      Подключаю видеопоток браузера…
                    </Text>
                  </div>
                ) : null}
              </div>
            ) : trace.isLoading || trace.isStarting || snapshot?.running ? (
              <div className="analysis-visual-trace__empty">
                <Loader size="m" />
                <Text as="span" variant="body-2" color="secondary">
                  {resolveEmptyLabel(snapshot, trace.hasFrameError)}
                </Text>
              </div>
            ) : (
              <div className="analysis-visual-trace__empty">
                <Text as="span" variant="body-2" color="secondary">
                  {resolveEmptyLabel(snapshot, trace.hasFrameError)}
                </Text>
                {resolveEmptyHint(snapshot) ? (
                  <Text
                    as="span"
                    variant="caption-2"
                    color="secondary"
                    className="analysis-visual-trace__empty-hint"
                  >
                    {resolveEmptyHint(snapshot)}
                  </Text>
                ) : null}
              </div>
            )}
          </div>
        </aside>
      ) : null}
    </div>
  );
}

type TraceController = ReturnType<typeof useAnalysisVisualTrace>;

type PictureInPictureLabel = Readonly<{
  action: string;
  surface: string;
  taskKey: string | null;
}>;

type PictureInPictureRefs = Readonly<{
  animationFrameRef: MutableRefObject<number | null>;
  onActiveChange: Dispatch<SetStateAction<boolean>>;
  pipWindowRef: MutableRefObject<Window | null>;
  videoRef: MutableRefObject<HTMLVideoElement | null>;
}>;

type StartPictureInPictureInput = PictureInPictureRefs & Readonly<{
  labelRef: MutableRefObject<PictureInPictureLabel>;
  pipCanvasRef: MutableRefObject<HTMLCanvasElement | null>;
  sourceCanvas: HTMLCanvasElement | null;
}>;

async function startPictureInPicture(input: StartPictureInPictureInput): Promise<void> {
  const sourceCanvas = input.sourceCanvas;
  if (!sourceCanvas) {
    throw new Error("NO_VISUAL_TRACE_CANVAS");
  }

  cleanupPictureInPicture(input);

  let documentPictureInPictureError: unknown = null;

  try {
    if (await startDocumentPictureInPicture({...input, sourceCanvas})) {
      input.onActiveChange(true);
      return;
    }
  } catch (error) {
    documentPictureInPictureError = error;
    cleanupPictureInPicture(input);
  }

  try {
    await startVideoPictureInPicture({...input, sourceCanvas});
    input.onActiveChange(true);
  } catch (error) {
    cleanupPictureInPicture(input);
    throw documentPictureInPictureError ?? error;
  }
}

async function startDocumentPictureInPicture(
  input: StartPictureInPictureInput & Readonly<{sourceCanvas: HTMLCanvasElement}>,
): Promise<boolean> {
  const documentPip = (window as DocumentPictureInPictureWindow).documentPictureInPicture;
  if (!documentPip?.requestWindow) return false;

  const sourceWidth = Math.max(1, input.sourceCanvas.width || 1280);
  const sourceHeight = Math.max(1, input.sourceCanvas.height || 720);
  const windowWidth = Math.min(960, Math.max(420, Math.round(sourceWidth / 2)));
  const windowHeight = Math.min(680, Math.max(280, Math.round(sourceHeight / 2)));
  const pipWindow = await documentPip.requestWindow({
    width: windowWidth,
    height: windowHeight,
    disallowReturnToOpener: false,
  });

  input.pipWindowRef.current = pipWindow;
  const pipCanvas = pipWindow.document.createElement("canvas");
  input.pipCanvasRef.current = pipCanvas;

  pipWindow.document.title = "SOVA live";
  pipWindow.document.documentElement.style.cssText = [
    "width:100%",
    "height:100%",
    "margin:0",
    "background:#080a0f",
  ].join(";");
  pipWindow.document.body.style.cssText = [
    "width:100%",
    "height:100%",
    "margin:0",
    "overflow:hidden",
    "background:#080a0f",
  ].join(";");
  pipCanvas.style.cssText = [
    "display:block",
    "width:100vw",
    "height:100vh",
    "background:#080a0f",
  ].join(";");
  pipWindow.document.body.appendChild(pipCanvas);

  pipWindow.addEventListener(
    "pagehide",
    () => cleanupPictureInPicture(input),
    {once: true},
  );
  pipWindow.addEventListener(
    "unload",
    () => cleanupPictureInPicture(input),
    {once: true},
  );

  startPictureInPictureRenderLoop({
    sourceCanvas: input.sourceCanvas,
    pipCanvas,
    animationFrameRef: input.animationFrameRef,
    labelRef: input.labelRef,
  });

  return true;
}

async function startVideoPictureInPicture(
  input: StartPictureInPictureInput & Readonly<{sourceCanvas: HTMLCanvasElement}>,
): Promise<void> {
  const pipDocument = document as PictureInPictureDocument;
  if (!pipDocument.pictureInPictureEnabled) {
    throw new Error("PICTURE_IN_PICTURE_UNSUPPORTED");
  }

  const pipCanvas = input.pipCanvasRef.current ?? document.createElement("canvas");
  input.pipCanvasRef.current = pipCanvas;
  startPictureInPictureRenderLoop({
    sourceCanvas: input.sourceCanvas,
    pipCanvas,
    animationFrameRef: input.animationFrameRef,
    labelRef: input.labelRef,
  });

  const video = (input.videoRef.current ?? document.createElement("video")) as PictureInPictureVideoElement;
  input.videoRef.current = video;
  video.muted = true;
  video.autoplay = true;
  video.playsInline = true;
  video.autoPictureInPicture = true;
  video.disablePictureInPicture = false;
  video.style.position = "fixed";
  video.style.width = "1px";
  video.style.height = "1px";
  video.style.opacity = "0";
  video.style.pointerEvents = "none";
  video.style.inset = "0 auto auto 0";
  video.srcObject = pipCanvas.captureStream(24);

  if (!video.requestPictureInPicture) {
    throw new Error("PICTURE_IN_PICTURE_UNSUPPORTED");
  }

  if (!video.isConnected) {
    document.body.appendChild(video);
  }

  video.addEventListener(
    "leavepictureinpicture",
    () => cleanupPictureInPicture(input),
    {once: true},
  );

  await video.play();
  await waitForVideoMetadata(video);
  await video.requestPictureInPicture();
}

function cleanupPictureInPicture(input: PictureInPictureRefs): void {
  if (input.animationFrameRef.current !== null) {
    window.cancelAnimationFrame(input.animationFrameRef.current);
    input.animationFrameRef.current = null;
  }

  const video = input.videoRef.current;
  const stream = video?.srcObject instanceof MediaStream ? video.srcObject : null;
  stream?.getTracks().forEach((track) => track.stop());

  if (video) {
    video.pause();
    video.srcObject = null;
    video.remove();
  }

  const pipWindow = input.pipWindowRef.current;
  input.pipWindowRef.current = null;
  if (pipWindow && !pipWindow.closed) {
    pipWindow.close();
  }

  input.onActiveChange(false);
}

function waitForVideoMetadata(video: HTMLVideoElement): Promise<void> {
  if (video.readyState >= HTMLMediaElement.HAVE_METADATA) return Promise.resolve();

  return new Promise((resolve) => {
    const timeoutId = window.setTimeout(resolve, 700);
    video.addEventListener(
      "loadedmetadata",
      () => {
        window.clearTimeout(timeoutId);
        resolve();
      },
      {once: true},
    );
  });
}

function startPictureInPictureRenderLoop(input: Readonly<{
  animationFrameRef: MutableRefObject<number | null>;
  labelRef: MutableRefObject<PictureInPictureLabel>;
  pipCanvas: HTMLCanvasElement;
  sourceCanvas: HTMLCanvasElement;
}>): void {
  const draw = () => {
    const sourceWidth = Math.max(1, input.sourceCanvas.width || 1280);
    const sourceHeight = Math.max(1, input.sourceCanvas.height || 720);
    const width = sourceWidth;
    const height = sourceHeight;

    if (input.pipCanvas.width !== width) input.pipCanvas.width = width;
    if (input.pipCanvas.height !== height) input.pipCanvas.height = height;

    const context = input.pipCanvas.getContext("2d", {alpha: false});
    if (context) {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#080a0f";
      context.fillRect(0, 0, width, height);
      context.drawImage(input.sourceCanvas, 0, 0, sourceWidth, sourceHeight);
    }

    input.animationFrameRef.current = window.requestAnimationFrame(draw);
  };

  draw();
}

function calculateExpandedGeometry(input: Readonly<{
  asideLeftBound: number;
  viewportWidth: number;
  viewportHeight: number;
}>): Readonly<{top: number; left: number; width: number; height: number}> {
  const top = 8;
  const right = 10;
  const bottom = 10;
  const headerHeight = 42;
  const thoughtsHeight = 126;
  const minWidth = 720;
  const minVideoHeight = 360;
  const left = Math.max(8, input.asideLeftBound - 8);
  const availableWidth = Math.max(
    minWidth,
    input.viewportWidth > 0 ? input.viewportWidth - left - right : minWidth,
  );
  const availableHeight = Math.max(
    headerHeight + thoughtsHeight + minVideoHeight,
    input.viewportHeight > 0 ? input.viewportHeight - top - bottom : 0,
  );
  const maxVideoHeight = Math.max(
    minVideoHeight,
    availableHeight - headerHeight - thoughtsHeight,
  );
  const videoWidth = Math.min(availableWidth, maxVideoHeight * (16 / 9));
  const videoHeight = videoWidth * (9 / 16);

  return {
    top,
    left,
    width: Math.floor(videoWidth),
    height: Math.floor(headerHeight + thoughtsHeight + videoHeight),
  };
}

function TraceActionOverlay(props: Readonly<{
  trace: TraceController;
  expanded: boolean;
}>) {
  const metadata = props.trace.streamMetadata;
  const snapshot = props.trace.snapshot;
  const action = metadata?.action ?? snapshot?.currentAction ?? null;
  const taskKey = metadata?.taskKey ?? snapshot?.currentTaskKey ?? null;
  const source = metadata?.source ?? null;
  const surface = resolveActionSurface(action);
  const readableAction = action ? normalizeTraceAction(action) : null;

  if (!snapshot?.running && !action && !taskKey) return null;

  if (!props.expanded) return null;

  return (
    <div className="analysis-visual-trace__thoughts-footer">
      <div className="analysis-visual-trace__thoughts-meta">
        <Text as="span" variant="caption-2">
          {surface}{source === "screenshot_fallback" ? " · резервный поток" : " · live"}
        </Text>
        {taskKey ? (
          <Text as="span" variant="caption-2">
            {taskKey}
          </Text>
        ) : null}
      </div>
      <Text as="span" variant="body-2" className="analysis-visual-trace__thoughts-text">
        {readableAction ?? "SOVA подготовила браузерный поток и ждёт следующее действие агента."}
      </Text>
    </div>
  );
}

function resolveActionSurface(action: string | null): string {
  if (!action) return "Агент Совы";
  if (action.startsWith("Wiki:")) return "Wiki · агент Совы";
  if (action.startsWith("TMS MCP:")) return "TMS MCP · агент Совы";
  if (action.startsWith("Figma MCP:")) return "Figma MCP · агент Совы";
  if (action.startsWith("Miro MCP:")) return "Miro MCP · агент Совы";
  if (action.startsWith("VLM:")) return "VLM · агент Совы";
  if (action.startsWith("MCP server:")) return "MCP · агент Совы";
  if (action.startsWith("Tracker:")) return "Tracker · агент Совы";
  return "Агент Совы";
}

function normalizeTraceAction(action: string): string {
  return action
    .replace(/^SOVA\s+думает\s*\(([^)]+)\):\s*/i, "SOVA выбрала шаг ($1): ")
    .replace(/^SOVA\s+думает:\s*/i, "SOVA уточнила фокус: ")
    .replace(/^Сова\s+думает:\s*/i, "SOVA уточнила фокус: ")
    .trim();
}

function createPictureInPictureLabel(trace: TraceController): PictureInPictureLabel {
  const metadata = trace.streamMetadata;
  const snapshot = trace.snapshot;
  const action = metadata?.action ?? snapshot?.currentAction ?? null;
  const taskKey = metadata?.taskKey ?? snapshot?.currentTaskKey ?? null;

  return {
    action: action
      ? normalizeTraceAction(action)
      : "SOVA показывает действия агента в браузере",
    surface: resolveActionSurface(action),
    taskKey,
  };
}

function resolvePictureInPictureError(error: unknown): string {
  const name = error instanceof DOMException ? error.name : "";

  if (name === "NotAllowedError") {
    return "Браузер заблокировал плавающее окно";
  }
  if (name === "NotSupportedError") {
    return "Плавающий плеер недоступен в этом браузере";
  }
  if (error instanceof Error && error.message === "NO_VISUAL_TRACE_CANVAS") {
    return "Дождись первого кадра трансляции";
  }

  return "Не удалось открыть плавающий плеер";
}

type TraceSnapshot = ReturnType<typeof useAnalysisVisualTrace>["snapshot"];

const VISUAL_TRACE_PROFILE_LOCKED = "VISUAL_TRACE_PROFILE_LOCKED";

function resolveFinishingLabel(snapshot: TraceSnapshot): string {
  const action = snapshot?.currentAction?.replace(/\s+/g, " ").trim();
  return normalizeFinishingAction(action);
}

function normalizeFinishingAction(action: string | null | undefined): string {
  const normalized = action?.trim() ?? "";

  if (/тест-?кейс|test case/i.test(normalized)) {
    return "SOVA готовит тест-кейсы";
  }
  if (/wiki|вики|документац/i.test(normalized)) {
    return "SOVA оформляет документацию";
  }
  if (/review|ревью|требован/i.test(normalized)) {
    return "SOVA собирает ревью требований";
  }
  if (/артефакт|artifact|результат/i.test(normalized)) {
    return "SOVA собирает итоговый результат";
  }

  return "SOVA завершает анализ";
}

function resolveEmptyLabel(
  snapshot: TraceSnapshot,
  hasFrameError: boolean,
): string {
  if (!snapshot?.enabled) return "Стриминг выключен в настройках сервера";
  if (snapshot.state === "error") return resolveErrorLabel(snapshot);
  if (snapshot.state === "stopped") return "Наблюдение остановлено";
  if (snapshot.state === "starting") return "Готовлю первый кадр браузера…";
  if (hasFrameError) return "Кадр пока недоступен";
  if (snapshot.running) return "Готовлю первый кадр браузера…";
  return "Кадр появится после первого действия агента";
}

/** Уточняющая подсказка под основным текстом пустого/ошибочного состояния. */
function resolveEmptyHint(snapshot: TraceSnapshot): string | null {
  if (snapshot?.errorCode === VISUAL_TRACE_PROFILE_LOCKED) {
    return "Закрой браузер или укажи отдельную копию профиля.";
  }
  if (snapshot?.state === "stopped") {
    return "Нажми «Запустить», чтобы продолжить наблюдение.";
  }
  return null;
}

function resolveErrorLabel(snapshot: NonNullable<TraceSnapshot>): string {
  if (snapshot.errorCode === VISUAL_TRACE_PROFILE_LOCKED) {
    return "Профиль браузера занят";
  }
  return snapshot.errorMessage ?? "Не удалось открыть браузер";
}
