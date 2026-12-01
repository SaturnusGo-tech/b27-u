import type {AnalysisTemplateCatalogItem} from "@/modules/analysis-create/domain/analysis-template/analysis-template.types";
import {getAnalysisTemplates as getAnalysisTemplatesRepository} from "@/modules/analysis-create/repository/analysis-templates/analysis-templates.repository";

/**
 * Возвращает `Analysis Templates` в сервисном слое сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function getAnalysisTemplates(): Promise<readonly AnalysisTemplateCatalogItem[]> {
  return getAnalysisTemplatesRepository();
}
