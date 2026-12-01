import type {AnalysisResultArtifact} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import {sanitizeExternalHref} from "@/shared/security/url/safe-url";

export function getTmsDestinationUrl(sessionId: string, exportUrl?: string | null): string {
  return sanitizeExternalHref(exportUrl) ?? `/analysis/${encodeURIComponent(sessionId)}/test-cases`;
}

export function getResultCasesUrl(sessionId: string, result?: AnalysisResultArtifact | null): string {
  for (const receipt of [result?.tmsPublication, ...(result?.scopes ?? []).map((scope) => scope.tmsPublication)]) {
    if (receipt?.status === "created") {
      const url = sanitizeExternalHref(receipt.planPublication?.testPlanUrl) ?? sanitizeExternalHref(receipt.testCasesPath);
      if (url) return url;
    }
  }
  return getTmsDestinationUrl(sessionId);
}
