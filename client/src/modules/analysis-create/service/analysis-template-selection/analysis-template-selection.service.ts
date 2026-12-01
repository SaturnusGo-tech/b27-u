import type {AnalysisTemplateCatalogItem} from "@/modules/analysis-create/domain/analysis-template/analysis-template.types";
import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";

/**
 * Находит `Analysis Template By Code` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function findAnalysisTemplateByCode(
  templates: readonly AnalysisTemplateCatalogItem[],
  code: AnalysisTemplateCode | null,
): AnalysisTemplateCatalogItem | null {
  if (!code) {
    return null;
  }

  return templates.find((template) => template.code === code) ?? null;
}

/**
 * Проверяет `Analysis Template Compatible With Mode` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function isAnalysisTemplateCompatibleWithMode(
  template: AnalysisTemplateCatalogItem,
  mode: AnalysisMode,
): boolean {
  return template.supportedModes.includes(mode);
}

/**
 * Находит `Default Compatible Analysis Template` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function findDefaultCompatibleAnalysisTemplate(
  templates: readonly AnalysisTemplateCatalogItem[],
  mode: AnalysisMode,
): AnalysisTemplateCatalogItem | null {
  return (
    templates.find(
      (template) =>
        template.isDefault && isAnalysisTemplateCompatibleWithMode(template, mode),
    ) ??
    templates.find((template) =>
      isAnalysisTemplateCompatibleWithMode(template, mode),
    ) ??
    null
  );
}
