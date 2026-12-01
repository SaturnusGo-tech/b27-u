import type {
  AnalysisSessionStatus,
} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";
import type {
  ProgressEventStatus,
  ProgressStreamState,
} from "@/modules/analysis-session/domain/progress-event/progress-event.types";

export const ANALYSIS_SESSION_STATUS_THEME = {
  created: "info",
  running: "info",
  completed: "success",
  completed_with_warnings: "warning",
  failed: "danger",
  cancelled: "warning",
} as const satisfies Readonly<Record<AnalysisSessionStatus, string>>;

export const ANALYSIS_SESSION_PROGRESS_THEME = {
  created: "info",
  running: "info",
  completed: "success",
  completed_with_warnings: "warning",
  failed: "danger",
  cancelled: "warning",
} as const satisfies Readonly<Record<AnalysisSessionStatus, string>>;

export const ANALYSIS_PROGRESS_EVENT_STATUS_THEME = {
  info: "info",
  started: "info",
  completed: "success",
  warning: "warning",
  failed: "danger",
  cancelled: "warning",
} as const satisfies Readonly<Record<ProgressEventStatus, string>>;

export const ANALYSIS_STREAM_STATE_THEME = {
  connecting: "warning",
  open: "success",
  reconnecting: "warning",
  closed: "unknown",
} as const satisfies Readonly<Record<ProgressStreamState, string>>;
