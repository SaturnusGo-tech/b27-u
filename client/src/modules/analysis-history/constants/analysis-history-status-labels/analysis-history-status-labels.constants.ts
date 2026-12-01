import type {AnalysisHistoryStatus} from "@/modules/analysis-history/domain";

export const ANALYSIS_HISTORY_STATUS_LABELS: Record<AnalysisHistoryStatus, string> = {
  created: "В очереди",
  running: "В процессе",
  completed: "Завершён",
  completed_with_warnings: "Завершён с предупреждениями",
  failed: "Ошибка",
  cancelled: "Отменён",
};
