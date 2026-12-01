import {analysisSessionSchema} from "@/modules/analysis-session/schema/analysis-session/analysis-session.schema";
import type {AnalysisSession} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";
import type {CreateAnalysisRequest} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import {requestJson} from "@/shared/api/http-client/http-client";

/**
 * Формирует `Analysis Session` через backend API в контуре сценария запуска анализа.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function createAnalysisSession(
  request: CreateAnalysisRequest,
): Promise<AnalysisSession> {
  return requestJson({
    path: "/api/analysis/sessions",
    schema: analysisSessionSchema,
    init: {
      method: "POST",
      body: JSON.stringify(request),
    },
  });
}
