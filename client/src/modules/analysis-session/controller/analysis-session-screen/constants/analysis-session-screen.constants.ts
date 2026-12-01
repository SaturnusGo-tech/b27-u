export const ANALYSIS_SESSION_SCREEN_COPY = {
  loadingMessage: "Получаю состояние AI-сессии…",
  loadErrorFallback: "Не удалось получить состояние сессии.",
  retryLabel: "Повторить",
} as const;

export const ANALYSIS_SESSION_RETRY_COPY = {
  successTitle: "Анализ поставлен на повторный запуск",
  successContent: "Создана новая сессия с сохранённой конфигурацией.",
  errorTitle: "Не удалось повторить анализ",
  errorFallback: "Повторный запуск анализа не выполнен.",
} as const;
