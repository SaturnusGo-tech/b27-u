import type {
  ApplicationI18nDictionary,
  ApplicationLanguage,
} from "../types/types";

export const DEFAULT_APPLICATION_LANGUAGE: ApplicationLanguage = "ru";

export const APPLICATION_LANGUAGE_OPTIONS: readonly Readonly<{
  value: ApplicationLanguage;
  content: string;
}>[] = [
  {value: "ru", content: "Русский"},
  {value: "en", content: "English"},
] as const;

export const APPLICATION_I18N_DICTIONARIES: Readonly<
  Record<ApplicationLanguage, ApplicationI18nDictionary>
> = {
  ru: {
    applicationShell: {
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
      testCasesPage: "Тест-кейсы",
      documentationLibraryPage: "Документация",
      testCasesLibraryPage: "Тест-кейсы",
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
      requirementsConfigurationNavAriaLabel: "Разделы конфигурации требований",
      interfaceSettings: "Интерфейс",
      appearanceSettings: "Оформление",
      applicationSettingsNavAriaLabel: "Разделы настроек приложения",
      interfaceThemeTitle: "Тема интерфейса",
      interfaceThemeLight: "Светлая",
      interfaceThemeDark: "Тёмная",
      languageSettings: "Язык и регион",
      languageSettingsHint: "UI и язык ответа агента",
      languageTitle: "Язык и регион",
      languageDescription:
        "",
      languageLabel: "Язык",
      globalSearch: "Поиск",
      globalSearchPlaceholder: "Найти раздел SOVA",
      newAnalysis: "Новый анализ",
      analysisHistory: "История SOVA",
      analysisHistoryTooltip: "Единая история анализов",
      documentation: "Документация",
      documentationTooltip: "Открыть документацию",
      testCasesLibrary: "Тест-кейсы",
      testCasesLibraryTooltip: "Открыть тест-кейсы",
      knowledgeBase: "База знаний",
      knowledgeBaseTooltip: "Открыть базу знаний",
      account: "Учетная запись",
      accountLoading: "Проверяю профиль...",
      accountAuthError:
        "Не удалось загрузить профиль рабочего пространства.",
    },
    analysisCreate: {
      pageTitle: "Sova",
      pageDescription:
        "Добавь задачи, проекты и документацию. Сова сама разберёт требования, подсветит риски и соберёт результат в выбранном формате.",
      signature: "Агент · требования и тест-кейсы",
      contextTitle: "Исходные материалы",
      contextDescription:
        "Собери контекст, с которым Агент должна начать работу.",
      trackerTitle: "Задачи и проекты",
      trackerDescription:
        "Добавь задачу или проект, которые задают основной рабочий контекст.",
      trackerPlaceholder:
        "SOVA-1, project:demo",
      trackerHint:
        "Можно вставить ключи задач или идентификаторы проектов через новую строку, запятую или точку с запятой.",
      addTrackerReferencesButton: "Добавить источники",
      documentationSourcesTitle: "Документация",
      documentationSourcesOptionalLabel: "Опционально",
      documentationSourcesDescription:
        "Добавь ссылки на документацию и привяжи каждую к нужной задаче.",
      documentationSourcesExpandAriaLabel: "Раскрыть добавление документации",
      documentationSourcesCollapseAriaLabel: "Свернуть добавление документации",
      documentationSourcesPlaceholder:
        "https://wiki.example/doc-1, https://wiki.example/doc-2",
      documentationSourcesHint:
        "Несколько ссылок можно вставить через запятую, точку с запятой или новую строку. Enter — перейти к привязке.",
      documentationSourcesAddButton: "Привязать документацию",
      launchTitle: "Проверка перед запуском",
      launchDescription:
        "Проверь результат, профиль и исходные материалы, с которыми Агент начнёт работу.",
      configurationLabel: "Итоговая настройка",
      configurationTitle: "Что Агент получит на старте",
      modeLabel: "Результат",
      languageLabel: "Язык",
      templateLabel: "Профиль",
      trackerReferencesLabel: "Источники",
      documentationLabel: "Документация",
      trackerPublicationLabel: "Запись в задачу",
      tmsPublicationLabel: "JSON",
      wikiDocumentationLabel: "Wiki",
      emptySummaryValue: "—",
      templateEmpty: "Стандартный профиль",
      trackerReferencesEmpty: "Не добавлены",
      documentationEmpty: "Не привязана",
      trackerPublicationEnabled: "Записать результат",
      trackerPublicationDisabled: "Не записывать",
      tmsPublicationEnabled: "Опубликовать тест-кейсы",
      tmsPublicationDisabled: "Не публиковать",
      wikiDocumentationDraftOnly: "Черновик в результате",
      wikiDocumentationCreate: "Создать страницу",
      wikiDocumentationUpdate: "Обновить страницу",
      openParametersButton: "Настроить",
      submitLabel: "Запустить",
      requirementsTitle: "Конфигурация требований",
      resultCompositionLabel: "Состав результата",
      resultCompositionHelpAriaLabel: "Что означает состав результата",
      resultCompositionHelpTitle: "Что попадёт в результат",
      publicationGroupLabel: "Публикация артефактов",
      publicationGroupDescription:
        "Выберите, какие материалы сохранить в рабочем пространстве.",
      trackerPublicationTitle: "Сохранить отчёт по связанной задаче",
      tmsPublicationTitle: "Сохранить тест-кейсы в JSON",
      wikiDocumentationTitle: "Разрешить запись в документацию SOVA",
      wikiDocumentationDescription:
        "Без разрешения Агент подготовит черновик документации",
      wikiModeLabel: "Режим записи",
      wikiTargetRootLabel: "Корневой slug",
      wikiPageSlugLabel: "Slug страницы",
      wikiTitleLabel: "Заголовок",
      wikiCreateMode: "Создать страницу",
      wikiUpdateMode: "Обновить страницу",
      wikiTargetRootPlaceholder: "docs",
      wikiTargetRootQuickPickLabel: "Проект документации",
      wikiTargetRootQuickPickAriaLabel:
        "Подставить проект бизнес-документации",
      wikiPageSlugPlaceholder: "auto / page-slug",
      wikiTitlePlaceholder: "Название документа",
      wikiTitleSuggestLabel: "Сгенерировать название",
      wikiTitleSuggestAriaLabel: "Сгенерировать название документации",
      wikiTitleSuggestLoadingLabel: "Генерирую название",
      templateStepTitle: "Профиль анализа",
      templateStepDescription:
        "Профиль задаёт фокус проверки и структуру результата.",
      templateOpenCatalogAriaLabel: "Открыть каталог профилей анализа",
      templateSelectedLabel: "Текущий профиль",
      templateGroupLabel: "Продуктовый разбор",
      templateGroupDescription:
        "Выберите шаблон, по которому SOVA разберёт бизнес-правила, требования, риски и тестовое покрытие.",
      templateLoadingLabel: "Загружаю шаблоны разбора...",
      templateRetryLabel: "Повторить",
      templateFallbackDescription:
        "Шаблон задаёт структуру продуктового анализа и итоговых артефактов.",
      templateHelpAriaLabel: "Описание шаблона продуктового разбора",
      templateEmptyForModeLabel:
        "Для выбранного состава результата нет доступных шаблонов.",
    },
    analysisModes: {
      requirementsReviewLabel: "Аудит требований",
      requirementsReviewDescription:
        "Агент проверит требования на полноту, ясность и согласованность, выделит пробелы, риски, противоречия и вопросы для уточнения.",
      requirementsReviewHelpAriaLabel: "Описание режима «Аудит требований»",
      requirementsReviewAndTestCasesLabel: "Аудит и тест-кейсы",
      requirementsReviewAndTestCasesDescription:
        "Агент проверит требования, выявит риски и подготовит тестовое покрытие с тест-кейсами.",
      requirementsReviewAndTestCasesHelpAriaLabel:
        "Описание режима «Аудит и тест-кейсы»",
      testCasesOnlyLabel: "Тест-кейсы",
      testCasesOnlyDescription:
        "Подготовка тестового покрытия и тест-кейсов по задачам и документации без отдельного аудита требований.",
      testCasesOnlyHelpAriaLabel: "Описание режима «Тест-кейсы»",
    },
    modelSelector: {
      triggerAriaLabel: "Выбор AI-модели",
      internalModeLabel: "Модели с открытыми весами",
      internalModeDescription:
        "SOVA отправляет запросы моделям с открытыми весами через OpenRouter.",
      internalAgentLabel: "Модели с открытыми весами",

      externalAgentLabel: "Коммерческие модели",
      externalModelDescription:
        "SOVA отправляет запросы коммерческим моделям через OpenRouter.",
    },
  },
  en: {
    applicationShell: {
      collapseNavigation: "Collapse navigation",
      expandNavigation: "Expand navigation",
      logoText: "SOVA",
      logoAriaLabel: "SOVA",
      breadcrumbsRoot: "SOVA",
      breadcrumbsAriaLabel: "Section navigation",
      createAnalysisPage: "New analysis",
      analysisHistoryPage: "SOVA history",
      analysisSessionPage: "Workflow",
      requirementsReviewPage: "Requirements review",
      testCasesPage: "Test cases",
      documentationLibraryPage: "Documentation",
      testCasesLibraryPage: "Test cases",
      knowledgeBasePage: "Knowledge base",
      fallbackPage: "Section",
      analysisSettings: "Analysis settings",
      analysisSettingsAriaLabel: "Analysis settings",
      applicationSettings: "Settings",
      applicationSettingsAriaLabel: "Settings",
      configurationSection: "Configuration",
      commonSection: "General",
      requirementsConfiguration: "Requirements configuration",
      requirementsConfigurationHint: "Review and workspace exports",
      requirementsConfigurationNavAriaLabel:
        "Requirements configuration sections",
      interfaceSettings: "Interface",
      appearanceSettings: "Appearance",
      applicationSettingsNavAriaLabel: "Application settings sections",
      interfaceThemeTitle: "Interface theme",
      interfaceThemeLight: "Light",
      interfaceThemeDark: "Dark",
      languageSettings: "Language and region",
      languageSettingsHint: "UI and agent response language",
      languageTitle: "Language and region",
      languageDescription:
        "",
      languageLabel: "Language",
      globalSearch: "Search",
      globalSearchPlaceholder: "Find a SOVA page",
      newAnalysis: "New analysis",
      analysisHistory: "SOVA history",
      analysisHistoryTooltip: "Unified analysis history",
      documentation: "Documentation",
      documentationTooltip: "Open documentation",
      testCasesLibrary: "Test cases",
      testCasesLibraryTooltip: "Open test cases",
      knowledgeBase: "Knowledge base",
      knowledgeBaseTooltip: "Open knowledge base",
      account: "Account",
      accountLoading: "Checking profile...",
      accountAuthError: "The workspace profile could not be loaded.",
    },
    analysisCreate: {
      pageTitle: "Sova",
      pageDescription:
        "Add workspace issues, projects, and documentation. SOVA will analyze requirements, highlight risks, and prepare the selected result.",
      signature: "Agent · requirements and test cases",
      contextTitle: "Source materials",
      contextDescription: "Collect the context the Agent should start with.",
      trackerTitle: "Issues and projects",
      trackerDescription:
        "Add a workspace issue or project that defines the primary working context.",
      trackerPlaceholder:
        "SOVA-1, project:demo",
      trackerHint:
        "You can paste issue keys or project identifiers separated by a new line, comma, or semicolon.",
      addTrackerReferencesButton: "Add sources",
      documentationSourcesTitle: "Documentation",
      documentationSourcesOptionalLabel: "Optional",
      documentationSourcesDescription:
        "Add documentation links and bind each one to the relevant issue.",
      documentationSourcesExpandAriaLabel: "Expand documentation input",
      documentationSourcesCollapseAriaLabel: "Collapse documentation input",
      documentationSourcesPlaceholder:
        "https://wiki.example/doc-1, https://wiki.example/doc-2",
      documentationSourcesHint:
        "Paste multiple links separated by a comma, semicolon, or new line. Press Enter to bind them.",
      documentationSourcesAddButton: "Bind documentation",
      launchTitle: "Pre-launch check",
      launchDescription:
        "Review the result, profile, and source materials the Agent will use.",
      configurationLabel: "Final setup",
      configurationTitle: "What the Agent receives at start",
      modeLabel: "Result",
      languageLabel: "Language",
      templateLabel: "Profile",
      trackerReferencesLabel: "Sources",
      documentationLabel: "Documentation",
      trackerPublicationLabel: "Write to issue",
      tmsPublicationLabel: "JSON",
      wikiDocumentationLabel: "Wiki",
      emptySummaryValue: "—",
      templateEmpty: "Standard profile",
      trackerReferencesEmpty: "Not added",
      documentationEmpty: "Not linked",
      trackerPublicationEnabled: "Write result",
      trackerPublicationDisabled: "Do not write",
      tmsPublicationEnabled: "Publish test cases",
      tmsPublicationDisabled: "Do not publish",
      wikiDocumentationDraftOnly: "Draft in result",
      wikiDocumentationCreate: "Create page",
      wikiDocumentationUpdate: "Update page",
      openParametersButton: "Configure",
      submitLabel: "Run",
      requirementsTitle: "Requirements configuration",
      resultCompositionLabel: "Result composition",
      resultCompositionHelpAriaLabel: "What the result composition means",
      resultCompositionHelpTitle: "What will be included",
      publicationGroupLabel: "Artifact publication",
      publicationGroupDescription:
        "Choose which records SOVA should save in this workspace.",
      trackerPublicationTitle: "Save an issue report",
      tmsPublicationTitle: "Save a test case export (JSON)",
      wikiDocumentationTitle: "Allow writing to SOVA documentation",
      wikiDocumentationDescription:
        "Without permission, the Agent will prepare a documentation draft",
      wikiModeLabel: "Write mode",
      wikiTargetRootLabel: "Root slug",
      wikiPageSlugLabel: "Page slug",
      wikiTitleLabel: "Title",
      wikiCreateMode: "Create page",
      wikiUpdateMode: "Update page",
      wikiTargetRootPlaceholder: "docs",
      wikiTargetRootQuickPickLabel: "Documentation project",
      wikiTargetRootQuickPickAriaLabel:
        "Insert business documentation project",
      wikiPageSlugPlaceholder: "auto / page-slug",
      wikiTitlePlaceholder: "Document title",
      wikiTitleSuggestLabel: "Generate title",
      wikiTitleSuggestAriaLabel: "Generate documentation title",
      wikiTitleSuggestLoadingLabel: "Generating title",
      templateStepTitle: "Analysis profile",
      templateStepDescription:
        "The profile defines the review focus and result structure.",
      templateOpenCatalogAriaLabel: "Open analysis profile catalog",
      templateSelectedLabel: "Current profile",
      templateGroupLabel: "Product review",
      templateGroupDescription:
        "Select the template SOVA will use for business rules, requirements, risks and test coverage.",
      templateLoadingLabel: "Loading review templates...",
      templateRetryLabel: "Retry",
      templateFallbackDescription:
        "The template defines the structure of the product analysis and final artifacts.",
      templateHelpAriaLabel: "Product review template description",
      templateEmptyForModeLabel:
        "No templates are available for the selected result composition.",
    },
    analysisModes: {
      requirementsReviewLabel: "Requirements audit",
      requirementsReviewDescription:
        "The Agent checks requirements for completeness, clarity and consistency, and highlights gaps, risks, contradictions and open questions.",
      requirementsReviewHelpAriaLabel: "Requirements audit mode description",
      requirementsReviewAndTestCasesLabel: "Audit and test cases",
      requirementsReviewAndTestCasesDescription:
        "The Agent reviews requirements, identifies risks and prepares test coverage with test cases.",
      requirementsReviewAndTestCasesHelpAriaLabel:
        "Audit and test cases mode description",
      testCasesOnlyLabel: "Test cases",
      testCasesOnlyDescription:
        "Prepare test coverage and test cases from issues and documentation without a separate requirements audit.",
      testCasesOnlyHelpAriaLabel: "Test cases mode description",
    },
    modelSelector: {
      triggerAriaLabel: "AI model selection",
      internalModeLabel: "Open-weight models",
      internalModeDescription:
        "SOVA sends requests to open-weight models through OpenRouter.",
      internalAgentLabel: "Open-weight models",

      externalAgentLabel: "Commercial models",
      externalModelDescription:
        "SOVA sends requests to commercial models through OpenRouter.",
    },
  },
} as const;
