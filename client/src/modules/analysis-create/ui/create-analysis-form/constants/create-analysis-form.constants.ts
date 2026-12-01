export const CREATE_ANALYSIS_FORM_SLOT_IDS = {
  requirementsPanel: "sova-analysis-requirements-panel-slot",
  languagePanel: "sova-analysis-language-panel-slot",
  submitButton: "sova-analysis-submit-slot",
} as const;

export const CREATE_ANALYSIS_FORM_EVENTS = {
  openRequirementsConfiguration:
    "sova:open-analysis-requirements-configuration",
} as const;

export const CREATE_ANALYSIS_FORM_COPY = {
  signature: "Агент · требования и тест-кейсы",

  trackerTraversalDialogTitle: "Как обработать добавленные источники?",
  trackerTraversalDialogDescription:
    "Выбери режим для источников, которые добавляешь сейчас. Для следующего добавления настройку можно изменить.",

  trackerTraversalDialogSwitchTitle: "Раскрыть связанный контур",
  trackerTraversalDialogSwitchDescription:
    "Агент включит вложенные или связанные задачи в исходные материалы вместе с текущим источником.",

  trackerTraversalDialogEnabledHint:
    "В анализ войдёт текущий источник и его связанный контур.",
  trackerTraversalDialogDisabledHint:
    "В анализ войдёт только выбранный источник.",

  trackerTraversalDialogCancelButton: "Отмена",
  trackerTraversalDialogApplyButton: "Добавить в контекст",
} as const;
