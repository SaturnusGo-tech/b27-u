import type {AnalysisStage} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";

export type ProgressEventType =
  | "session_created"
  | "stage_started"
  | "stage_completed"
  | "analysis_scope_planned"
  | "analysis_scope_started"
  | "analysis_scope_completed"
  | "agent_run_started"
  | "agent_step_started"
  | "agent_step_completed"
  | "agent_step_failed"
  | "agent_run_completed"
  | "agent_run_failed"
  | "source_read_started"
  | "source_read_completed"
  | "source_read_failed"
  | "warning"
  | "analysis_completed"
  | "session_completed"
  | "session_failed"
  | "session_cancelled";

export type ProgressEventStatus =
  | "info"
  | "started"
  | "completed"
  | "warning"
  | "failed"
  | "cancelled";

export type ProgressPayloadValue =
  | string
  | number
  | boolean
  | null
  | ProgressPayloadArray
  | ProgressPayloadObject;

export interface ProgressPayloadArray extends ReadonlyArray<ProgressPayloadValue> {}
export interface ProgressPayloadObject {
  readonly [key: string]: ProgressPayloadValue;
}

export type ProgressPayload = Readonly<Record<string, ProgressPayloadValue>>;

export type ProgressEvent = Readonly<{
  sessionId: string;
  sequence: number;
  timestamp: string;
  eventType: ProgressEventType;
  stage: AnalysisStage;
  status: ProgressEventStatus;
  message: string;
  payload: ProgressPayload | null;
}>;

export type ProgressStreamState =
  | "connecting"
  | "open"
  | "reconnecting"
  | "closed";

export type ProgressEventStatusFilter = "all" | ProgressEventStatus;
export type ProgressEventStageFilter = "all" | AnalysisStage;
