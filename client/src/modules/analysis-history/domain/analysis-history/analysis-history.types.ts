import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {AnalysisAgentRunMetadata} from "@/shared/domain/agent-mode";

export type AnalysisHistoryStatus =
  | "created"
  | "running"
  | "completed"
  | "completed_with_warnings"
  | "failed"
  | "cancelled";

export type AnalysisHistoryExecutor = Readonly<{
  userId: string;
  displayName: string | null;
  avatarUrl: string | null;
}>;

export type AnalysisHistoryItem = Readonly<{
  sessionId: string;
  historyKey: string;
  mode: AnalysisMode;
  status: AnalysisHistoryStatus;
  taskTitle: string;
  displayName: string;
  executor: AnalysisHistoryExecutor;
  agentMode: AnalysisAgentRunMetadata;
  hasRequirementsReview: boolean;
  hasTestCases: boolean;
  tmsTestPlanUrl: string | null;
  startedAt: string;
  completedAt: string | null;
}>;

export type AnalysisHistoryPage = Readonly<{
  items: readonly AnalysisHistoryItem[];
  nextCursor: string | null;
}>;
