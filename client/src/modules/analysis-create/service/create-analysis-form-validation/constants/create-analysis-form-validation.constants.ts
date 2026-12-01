import {MAX_TRACKER_REFERENCES} from "@/modules/analysis-create/constants";

export const CREATE_ANALYSIS_FORM_VALIDATION_MESSAGES = {
  trackerReferencesRequired: "Добавь хотя бы одну задачу, проект или ссылку.",
  trackerReferencesLimit: `Можно добавить не более ${MAX_TRACKER_REFERENCES} исходных источников.`,
  documentationBindingUrlInvalid:
    "Каждая ссылка на документацию должна быть корректной HTTPS-ссылкой на документ.",
  documentationBindingTargetInvalid:
    "Документацию можно привязать только к явно добавленному источнику.",
  wikiTargetRequired:
    "Для записи в Wiki укажи разрешённый корневой slug.",
  wikiPageSlugRequiredForUpdate:
    "Для обновления существующей Wiki-страницы укажи slug страницы.",
} as const;
