import type {
  AnalysisSessionStatus,
  AnalysisStage,
} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";
import type {
  ProgressEventStatus,
  ProgressStreamState,
} from "@/modules/analysis-session/domain/progress-event/progress-event.types";

export const ANALYSIS_STAGE_ORDER: readonly AnalysisStage[] = [
  "session_created",
  "request_validated",
  "references_normalized",
  "tracker_acquisition",
  "documentation_acquisition",
  "context_assembly",
  "requirements_review",
  "test_cases_generation",
  "output_validation",
  "persistence",
  "finished",
];

export const ANALYSIS_STAGE_LABELS: Readonly<Record<AnalysisStage, string>> = {
  session_created: "Сессия создана",
  request_validated: "Проверка запроса",
  references_normalized: "Нормализация ссылок",
  tracker_acquisition: "Сбор Tracker-контекста",
  documentation_acquisition: "Чтение документации",
  context_assembly: "Сбор AI-контекста",
  requirements_review: "Анализ требований",
  test_cases_generation: "Генерация тест-кейсов",
  output_validation: "Проверка результата",
  persistence: "Сохранение артефактов",
  finished: "Анализ завершён",
};

export const ANALYSIS_STATUS_LABELS: Readonly<
  Record<AnalysisSessionStatus, string>
> = {
  created: "В очереди",
  running: "В работе",
  completed: "Завершена",
  completed_with_warnings: "Завершена с предупреждениями",
  failed: "Ошибка",
  cancelled: "Отменена",
};

export const ANALYSIS_PROGRESS_EVENT_STATUS_LABELS: Readonly<
  Record<ProgressEventStatus, string>
> = {
  info: "Инфо",
  started: "В работе",
  completed: "Готово",
  warning: "Предупреждение",
  failed: "Ошибка",
  cancelled: "Отменено",
};

export const ANALYSIS_STREAM_STATE_LABELS: Readonly<
  Record<ProgressStreamState, string>
> = {
  connecting: "Подключение",
  open: "Подключён",
  reconnecting: "Переподключение",
  closed: "Закрыт",
};
