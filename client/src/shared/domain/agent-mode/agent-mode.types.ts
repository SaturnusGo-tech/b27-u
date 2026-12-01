import type {AiModelExecutionMode} from "@/shared/domain/model-selection/model-selection.types";

export type AnalysisAgentModelProviderScope = "internal" | "external";

export type AnalysisAgentModelUsage = Readonly<{
  providerScope: AnalysisAgentModelProviderScope;
  modelId: string;
  label: string;
  routeLabel: string;
  roleLabels: readonly string[];
}>;

export type AnalysisAgentRunMetadata = Readonly<{
  enabled: boolean;
  executionMode: AiModelExecutionMode;
  label: string;
  models: readonly AnalysisAgentModelUsage[];
}>;
