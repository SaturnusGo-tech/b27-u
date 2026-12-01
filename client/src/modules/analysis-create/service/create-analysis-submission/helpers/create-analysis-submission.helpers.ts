/**
 * Формирует `Analysis Idempotency Key` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function createAnalysisIdempotencyKey(): string {
  return crypto.randomUUID();
}
