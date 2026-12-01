import type {AnalysisSession} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";
import {analysisSessionSchema} from "@/modules/analysis-session/schema/analysis-session/analysis-session.schema";
import {requestJson} from "@/shared/api/http-client/http-client";

/**
 * Возвращает `Analysis Session` из backend API для экрана хода анализа и live-прогресса.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function getAnalysisSession(sessionId: string): Promise<AnalysisSession> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(sessionId)}`,
    schema: analysisSessionSchema,
  });
}

export function cancelAnalysisSession(sessionId: string): Promise<AnalysisSession> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(sessionId)}/cancel`,
    schema: analysisSessionSchema,
    init: {
      method: "POST",
    },
  });
}
