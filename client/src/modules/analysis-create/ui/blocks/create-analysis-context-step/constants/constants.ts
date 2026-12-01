export const CREATE_ANALYSIS_CONTEXT_STEP_COPY = {
  title: "Исходные материалы",
  description:
    "Собери контекст, с которым Агент должна начать работу.",

  overviewKicker: "Контекст",
  overviewTitle: "Что Агент возьмёт в работу",
  trackerMetricLabel: "Источники",
  documentationMetricLabel: "Привязки документации",

  trackerTitle: "Задачи и проекты",
  trackerDescription:
    "Добавь задачу или проект, которые задают основной рабочий контекст.",
  trackerAddedLabel: "Добавлены",
  trackerPlaceholder:
    "SOVA-1, project:demo",
  trackerHint:
    "Можно вставить ключи задач или идентификаторы проектов через новую строку, запятую или точку с запятой.",
  addTrackerReferencesButton: "Добавить источники",
} as const;
