import type {AnalysisSession} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";
import {analysisSessionSchema} from "@/modules/analysis-session/schema/analysis-session/analysis-session.schema";
import {requestJson} from "@/shared/api/http-client/http-client";

/**
 * Повторно запускает `Failed Analysis Session` через backend API в контуре экрана хода анализа и live-прогресса.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function retryFailedAnalysisSession(params: Readonly<{
  sessionId: string;
  trackerReferences?: readonly string[];
}>): Promise<AnalysisSession> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(params.sessionId)}/retry`,
    schema: analysisSessionSchema,
    init: {
      method: "POST",
      body: JSON.stringify(
        params.trackerReferences
          ? {trackerReferences: params.trackerReferences}
          : {},
      ),
    },
  });
}
