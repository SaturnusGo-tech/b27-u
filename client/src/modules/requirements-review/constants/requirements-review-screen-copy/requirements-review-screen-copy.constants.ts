   export const REQUIREMENTS_REVIEW_SCREEN_COPY = {
    loadingLabel: "Загружаю review требований…",
    loadErrorFallback: "Не удалось получить результат анализа.",
    missingReviewMessage:
      "Для этой сессии публичный review требований отсутствует. Такой результат корректен для режима только тест-кейсов.",
    retryLabel: "Повторить",
    openTmsActionLabel: "Открыть тест-кейсы",
    downloadReviewReportActionLabel: "Скачать review PDF",

    questionDrawerTitle: "Вопрос к постановке",
    questionDrawerRationaleTitle: "Почему это нужно прояснить?",
    questionDrawerSourcesTitle: "Связанные источники",

    zoneDrawerTitle: "Разбор зоны ответственности",
    zoneDrawerSummaryTitle: "Доля приоритетных",
    zoneDrawerFindingsTitle: "Состав находок",
    zoneDrawerEmptySection: "В этой секции замечаний не сформировано.",
    zoneDrawerEmptyFilteredMessage:
      "По выбранным фильтрам в этой зоне замечаний не найдено.",
    zoneDrawerChartEmptyMessage:
      "Для выбранной зоны недостаточно данных, чтобы построить диаграмму.",
    zoneDrawerFindingTypeFilterLabel: "Тип находки",
    zoneDrawerAllFindingTypesLabel: "Все типы",

    sectionDrawerTitle: "Секция review",
    sectionDrawerLead:
      "Все замечания, которые попали в выбранную секцию диаграммы «Нагрузка по секциям». Здесь можно быстро разобрать конкретный кластер проблем без просмотра всего review.",
    sectionDrawerSeverityTitle: "Распределение по приоритетам",
    sectionDrawerFindingsTitle: "Состав секции",
    sectionDrawerEmptyMessage: "По выбранному фильтру замечаний не найдено.",
    sectionDrawerFilterLabel: "Приоритет",

    drawerCloseButton: "Закрыть",

    findingsLabel: "Замечаний",
    highPriorityLabel: "Высокие + критичные",
    criticalLabel: "Критичные",
    highLabel: "Высокие",
    sectionsLabel: "Секций",
    priorityShareLabel: "Доля приоритетных",
  } as const;
