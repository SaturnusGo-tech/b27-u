import type {AnalysisHistoryPage} from "@/modules/analysis-history/domain";
import {analysisHistoryPageSchema} from "@/modules/analysis-history/schema";
import {requestJson} from "@/shared/api/http-client/http-client";

const HISTORY_PAGE_SIZE = 20;

/**
 * Возвращает `Analysis History Page` из backend API для экрана истории анализов.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function getAnalysisHistoryPage(input: Readonly<{
  cursor: string | null;
}>): Promise<AnalysisHistoryPage> {
  const params = new URLSearchParams({limit: String(HISTORY_PAGE_SIZE)});
  if (input.cursor) params.set("cursor", input.cursor);

  return requestJson({
    path: `/api/analysis/history?${params.toString()}`,
    schema: analysisHistoryPageSchema,
  });
}
