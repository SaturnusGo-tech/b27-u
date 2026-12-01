import type {
  AiProviderReadinessSnapshot,
  AnalysisProblemsSummary,
} from "@/modules/analysis-diagnostics/domain/analysis-problems/analysis-problems.types";
import {
  aiProviderReadinessSnapshotSchema,
  analysisProblemsSummarySchema,
} from "@/modules/analysis-diagnostics/schema/analysis-problems/analysis-problems.schema";
import {requestJson} from "@/shared/api/http-client/http-client";

export function getAnalysisProblems(): Promise<AnalysisProblemsSummary> {
  return requestJson({
    path: "/api/analysis/problems",
    schema: analysisProblemsSummarySchema,
  });
}

export function getAiProviderReadiness(): Promise<AiProviderReadinessSnapshot> {
  return requestJson({
    path: "/api/analysis/problems/ai-provider-readiness",
    schema: aiProviderReadinessSnapshotSchema,
  });
}

export function refreshAiProviderReadiness(): Promise<AiProviderReadinessSnapshot> {
  return requestJson({
    path: "/api/analysis/problems/ai-provider-readiness/refresh",
    schema: aiProviderReadinessSnapshotSchema,
    init: {method: "POST"},
  });
}
