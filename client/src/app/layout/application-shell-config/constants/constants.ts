   export const APPLICATION_SHELL_IDS = {
    analysisSubmitSlot: "sova-analysis-submit-slot",
    analysisSessionProgressSlot: "sova-analysis-session-progress-slot",
    analysisSessionOverflowSlot: "sova-analysis-session-overflow-slot",
    requirementsReviewActionsSlot: "sova-requirements-review-actions-slot",
    requirementsReviewPinSlot: "sova-requirements-review-pin-slot",
    analysisRequirementsPanelSlot: "sova-analysis-requirements-panel-slot",
    analysisLanguagePanelSlot: "sova-analysis-language-panel-slot",
  } as const;
  
  export const APPLICATION_SHELL_EVENTS = {
    openRequirementsConfiguration:
      "sova:open-analysis-requirements-configuration",
  } as const;
  
  
  export const APPLICATION_SHELL_ROUTE_PATTERNS = {
    analysisSessionId: /^\/analysis\/([^/]+)/,
    analysisHistory: /^\/history$/,
    analysisSession: /^\/analysis\/[^/]+$/,
    requirementsReview: /^\/analysis\/[^/]+\/review$/,
    documentationLibrary: /^\/documentation$/,
    knowledgeBase: /^\/knowledge-base$/,
  } as const;
  
  export const APPLICATION_SHELL_LABELS = {
    collapseNavigation: "Свернуть навигацию",
    expandNavigation: "Развернуть навигацию",
    logoText: "SOVA",
    logoAriaLabel: "SOVA",
    breadcrumbsRoot: "SOVA",
    breadcrumbsAriaLabel: "Навигация по разделам",
    createAnalysisPage: "Новый анализ",
    analysisHistoryPage: "История SOVA",
    analysisSessionPage: "Рабочий процесс",
    requirementsReviewPage: "Ревью требований",
    documentationLibraryPage: "Документация",
    knowledgeBasePage: "База знаний",
    fallbackPage: "Раздел",
    analysisSettings: "Настройки анализа",
    analysisSettingsAriaLabel: "Настройки анализа",
    applicationSettings: "Настройки",
    applicationSettingsAriaLabel: "Настройки",
    configurationSection: "Конфигурация",
    commonSection: "Общие",
    requirementsConfiguration: "Конфигурация требований",
    requirementsConfigurationHint: "Результат и экспорт",
    requirementsConfigurationNavAriaLabel:
      "Разделы конфигурации требований",
    interfaceSettings: "Интерфейс",
    appearanceSettings: "Оформление",
    applicationSettingsNavAriaLabel: "Разделы настроек приложения",
    interfaceThemeTitle: "Тема интерфейса",
    interfaceThemeLight: "Светлая",
    interfaceThemeDark: "Тёмная",
    languageSettings: "Язык и регион",
    globalSearch: "Поиск",
    globalSearchPlaceholder: "Найти раздел SOVA",
    newAnalysis: "Новый анализ",
    analysisHistory: "История SOVA",
    analysisHistoryTooltip: "Единая история анализов",
    documentation: "Документация",
    documentationTooltip: "Открыть документацию",
    knowledgeBase: "База знаний",
    knowledgeBaseTooltip: "Открыть базу знаний",
    account: "Учетная запись",
    accountLoading: "Проверяю профиль...",
    accountAuthError: "Не удалось загрузить профиль рабочего пространства.",
  } as const;
