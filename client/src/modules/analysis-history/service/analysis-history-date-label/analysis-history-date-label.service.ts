/**
 * Форматирует данные для отображения `Analysis History Date Label` для экрана истории анализов.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function formatAnalysisHistoryDateLabel(timestamp: string): string {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) {
    return "Дата недоступна";
  }

  return new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}
