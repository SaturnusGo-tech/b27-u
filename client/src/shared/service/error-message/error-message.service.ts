import {ApiClientError} from "@/shared/api/api-client-error/api-client-error";

/**
 * Приводит неизвестную ошибку к безопасному пользовательскому сообщению с заданным fallback.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function resolveErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiClientError) return error.message;
  if (error instanceof Error && error.message.trim()) return error.message;
  return fallback;
}
