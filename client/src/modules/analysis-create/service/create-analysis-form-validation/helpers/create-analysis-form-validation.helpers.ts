import {sanitizeExternalHref} from "@/shared/security/url/safe-url";

/**
 * Проверяет URL документации для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function isHttpUrl(value: string): boolean {
  return /^https:\/\//i.test(value.trim()) && sanitizeExternalHref(value) !== null;
}
