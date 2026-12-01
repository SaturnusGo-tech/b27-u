export type AnalysisVisualTraceState =
  | "disabled"
  | "idle"
  | "starting"
  | "running"
  | "finishing"
  | "stopped"
  | "error";

export type AnalysisVisualTraceSnapshot = Readonly<{
  enabled: boolean;
  available: boolean;
  sessionId: string;
  state: AnalysisVisualTraceState;
  running: boolean;
  sequence: number;
  currentUrl: string | null;
  currentTitle: string | null;
  currentAction: string | null;
  currentTaskKey: string | null;
  frameVersion: number;
  frameUpdatedAt: string | null;
  frameUrl: string | null;
  errorCode: string | null;
  errorMessage: string | null;
  updatedAt: string;
}>;

export type AnalysisVisualTraceStreamToken = Readonly<{
  sessionId: string;
  streamPath: string;
  expiresAt: string;
}>;

export type AnalysisVisualTracePoint = Readonly<{
  x: number;
  y: number;
}>;

export type AnalysisVisualTraceRect = Readonly<{
  x: number;
  y: number;
  width: number;
  height: number;
}>;

export type AnalysisVisualTraceFrameMetadata = Readonly<{
  protocolVersion: 1;
  type: "frame";
  sessionId: string;
  sequence: number;
  source: "cdp_screencast" | "screenshot_fallback";
  mime: "image/jpeg" | "image/png";
  width: number;
  height: number;
  deviceScaleFactor: number;
  pageScaleFactor: number;
  scrollOffsetX: number;
  scrollOffsetY: number;
  browserState:
    | "starting"
    | "live"
    | "finalizing"
    | "completed"
    | "failed"
    | "closed"
    | "error";
  action: string | null;
  taskKey: string | null;
  url: string | null;
  title: string | null;
  cursor: AnalysisVisualTracePoint | null;
  focus: AnalysisVisualTraceRect | null;
  capturedAt: string;
  sentAtEpochMs: number;
}>;

export type AnalysisVisualTraceStreamStatus =
  | "idle"
  | "connecting"
  | "open"
  | "closed"
  | "error";
