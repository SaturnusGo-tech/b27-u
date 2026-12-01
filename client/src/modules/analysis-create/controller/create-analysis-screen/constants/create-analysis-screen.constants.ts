import {MAX_TRACKER_REFERENCES} from "@/modules/analysis-create/constants";

export const CREATE_ANALYSIS_SCREEN_COPY = {
  loadingLabel: "Запускаем анализ",
  createSuccessTitle: "Анализ запущен",
  createSuccessContent:
    "Агент начала читать источники и подключённую документацию.",
  createErrorTitle: "Не удалось запустить анализ",
  createErrorFallback: "Проверь исходные материалы и попробуй запустить анализ ещё раз.",
  applicabilityCheckErrorTitle: "Не удалось проверить профиль анализа",
  applicabilityCheckErrorFallback:
    "Проверь соединение и повтори запуск анализа.",
  preflightCheckErrorTitle: "Не удалось проверить пересечения запусков",
  preflightCheckErrorFallback:
    "Проверь соединение и повтори запуск анализа.",
  wikiTitleSuggestionErrorTitle: "Не удалось сгенерировать заголовок",
  wikiTitleSuggestionErrorFallback:
    "Проверь доступ к Tracker или введи название вручную.",
  emptyReferenceTitle: "Добавь источник",
  emptyReferenceContent:
    "Введи ключ задачи, идентификатор проекта и повтори действие.",
  duplicateReferenceTitle: "Источники уже добавлены",
  duplicateReferenceContent:
    "Все указанные источники уже есть в списке.",
  limitReferenceTitle: "Превышен лимит источников",
  limitReferenceContent: `Можно добавить не более ${MAX_TRACKER_REFERENCES} уникальных источников.`,
  referencesAddedTitle: "Источники добавлены",
  validationTitle: "Проверь настройки анализа",
} as const;
