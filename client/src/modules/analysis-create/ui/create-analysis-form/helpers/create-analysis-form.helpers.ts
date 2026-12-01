import {CREATE_ANALYSIS_FORM_EVENTS} from "../constants/create-analysis-form.constants";

/**
 * Определяет `Documentation Meta` для повторного использования внутри сценария запуска анализа.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function resolveDocumentationMeta(value: string): string | null {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);
    return url.hostname || null;
  } catch {
    return null;
  }
}

/**
 * Открывает `Requirements Configuration Panel` для повторного использования внутри сценария запуска анализа.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function openRequirementsConfigurationPanel(): void {
  window.dispatchEvent(
    new CustomEvent(
      CREATE_ANALYSIS_FORM_EVENTS.openRequirementsConfiguration,
    ),
  );
}
