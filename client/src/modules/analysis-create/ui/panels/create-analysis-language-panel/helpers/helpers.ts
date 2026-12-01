import type {AnalysisLanguage} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

/**
 * Определяет `Analysis Language` для повторного использования внутри сценария запуска анализа.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function resolveAnalysisLanguage(value: string): AnalysisLanguage | null {
  if (value === "ru" || value === "en") {
    return value;
  }

  return null;
}
