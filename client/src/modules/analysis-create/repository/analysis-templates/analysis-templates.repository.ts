import type {AnalysisTemplateCatalogItem} from "@/modules/analysis-create/domain/analysis-template/analysis-template.types";
import {analysisTemplatesSchema} from "@/modules/analysis-create/schema";
import {requestJson} from "@/shared/api/http-client/http-client";

/**
 * Возвращает `Analysis Templates` из backend API для сценария запуска анализа.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function getAnalysisTemplates(): Promise<readonly AnalysisTemplateCatalogItem[]> {
  return requestJson({
    path: "/api/analysis/templates",
    schema: analysisTemplatesSchema,
  });
}
