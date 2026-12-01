import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";

import type {
  AnalysisSessionStatus,
  AnalysisStage,
} from "../analysis-session/analysis-session.types";

export type AnalysisActiveJobStatus = "queued" | "running";

export type AnalysisActiveJob = Readonly<{
  jobId: string;
  sessionId: string;
  jobStatus: AnalysisActiveJobStatus;
  sessionStatus: Extract<AnalysisSessionStatus, "created" | "running">;
  stage: AnalysisStage;
  mode: AnalysisMode;
  taskTitle: string;
  runAfter: string;
  lockedAt: string | null;
  heartbeatAt: string | null;
  attempts: number;
  maxAttempts: number;
  createdAt: string;
  updatedAt: string;
}>;

export type AnalysisActiveJobsSummary = Readonly<{
  running: readonly AnalysisActiveJob[];
  queued: readonly AnalysisActiveJob[];
}>;
