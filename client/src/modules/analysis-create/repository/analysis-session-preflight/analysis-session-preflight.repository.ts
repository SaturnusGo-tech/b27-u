import type {AnalysisSessionPreflightAssessment} from "@/modules/analysis-create/domain/analysis-session-preflight/analysis-session-preflight.types";
import type {CreateAnalysisRequest} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import {analysisSessionPreflightSchema} from "@/modules/analysis-create/schema";
import {requestJson} from "@/shared/api/http-client/http-client";

/**
 * Запрашивает и нормализует `Analysis Session Preflight` через backend API в контуре сценария запуска анализа.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function inspectAnalysisSessionPreflight(
  request: CreateAnalysisRequest,
): Promise<AnalysisSessionPreflightAssessment> {
  return requestJson({
    path: "/api/analysis/sessions/preflight",
    schema: analysisSessionPreflightSchema,
    init: {
      method: "POST",
      body: JSON.stringify(request),
    },
  });
}
