import type {AnalysisSessionStatus} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";

/**
 * Проверяет, завершилась ли сессия анализа окончательным статусом и больше не требует live-обновлений.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function isTerminalSessionStatus(status: AnalysisSessionStatus): boolean {
  return (
    status === "completed" ||
    status === "completed_with_warnings" ||
    status === "failed" ||
    status === "cancelled"
  );
}
