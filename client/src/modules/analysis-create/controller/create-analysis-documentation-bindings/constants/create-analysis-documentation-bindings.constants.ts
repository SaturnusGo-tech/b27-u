export const CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY = {
  emptyTitle: "Добавь ссылки на документацию",
  emptyContent:
    "Вставь одну или несколько http/https ссылок через запятую и повтори действие.",
  invalidTitle: "Проверь ссылки на документацию",
  invalidContent:
    "Каждая ссылка должна быть корректным http или https URL.",
  inspectionFailedTitle: "Не удалось проверить документацию",
  inspectionFailedFallback:
    "Не удалось проверить ссылки и определить тип источника.",
  trackerRequiredTitle: "Сначала добавь задачи",
  trackerRequiredContent:
    "Документацию можно привязать только к явно добавленной задаче.",
  targetRequiredTitle: "Выбери задачу",
  targetRequiredContent:
    "Для каждой документации нужно явно выбрать одну задачу, чтобы контекст не смешивался.",
  addedTitle: "Документация привязана",
  duplicateTitle: "Привязки уже добавлены",
  duplicateContent:
    "Указанные пары «документация → задача» уже присутствуют в контексте.",
} as const;
