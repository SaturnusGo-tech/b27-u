import type {AnalysisResultArtifact} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import {analysisResultSchema} from "@/modules/analysis-result/schema/analysis-result/analysis-result.schema";
import {requestJson} from "@/shared/api/http-client/http-client";

/**
 * Возвращает `Analysis Result` из backend API для загрузки итогового результата анализа.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function getAnalysisResult(sessionId: string): Promise<AnalysisResultArtifact> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(sessionId)}/result`,
    schema: analysisResultSchema,
  });
}
