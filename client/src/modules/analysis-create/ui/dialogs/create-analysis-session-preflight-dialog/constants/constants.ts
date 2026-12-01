import type {AnalysisSessionScopeCollisionType} from "@/modules/analysis-create/domain/analysis-session-preflight/analysis-session-preflight.types";

export const CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY = {
  blockedTitle: "Такой анализ уже выполняется",
  blockedDescription:
    "Агент нашла активный анализ с теми же исходными материалами. Повторный запуск заблокирован, чтобы не создавать повторную сессию.",
  warningTitle: "Найдены пересечения с другими анализами",
  warningTitleVersion: "Новая версия анализа",
  warningDescription:
    "По этому источнику уже есть сохранённый прогон. Задай понятное имя версии, чтобы результат не смешивался в истории.",
  versionFieldLabel: "Название версии",
  versionFieldHint:
    "По умолчанию SOVA подставляет следующую версию. Значение можно заменить на любое удобное название.",
  backButton: "Вернуться к настройке",
  continueButton: "Запустить версию",
  launchAllowedButton: "Запустить только новые",
  openExistingButton: "Открыть текущий анализ",
  includeChildrenLabel: "с расширенным контуром",
  directScopeLabel: "только выбранный источник",
} as const;

export const CREATE_ANALYSIS_SESSION_PREFLIGHT_COLLISION_COPY: Readonly<
  Record<AnalysisSessionScopeCollisionType, string>
> = {
  exact_active_duplicate:
    "Полностью такой же анализ уже выполняется. Повторный запуск заблокирован.",
  exact_completed_duplicate:
    "Анализ с такими исходными материалами уже завершался ранее. Можно открыть историю или запустить новый прогон.",
  same_root_active_overlap:
    "По этому основному источнику уже идёт другой анализ с отличающимися настройками.",
  same_root_completed_overlap:
    "По этому основному источнику уже был другой завершённый анализ с отличающимися настройками.",
};
