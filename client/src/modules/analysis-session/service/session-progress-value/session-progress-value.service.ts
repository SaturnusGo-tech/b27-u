import {ANALYSIS_STAGE_ORDER} from "@/modules/analysis-session/constants";
import type {AnalysisScopeProgressItem} from "@/modules/analysis-session/domain/analysis-scope-progress/analysis-scope-progress.types";
import type {
  AnalysisSessionStatus,
  AnalysisStage,
} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";

/**
 * Вычисляет отображаемый процент прогресса по состоянию сессии и пришедшим этапам анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function getSessionProgressValue(
  stage: AnalysisStage,
  status: AnalysisSessionStatus,
  scopes: readonly AnalysisScopeProgressItem[],
): number {
  if (
    status === "completed" ||
    status === "completed_with_warnings" ||
    status === "failed" ||
    status === "cancelled"
  ) {
    return 100;
  }

  if (scopes.length > 0) {
    return getScopedProgressValue(scopes);
  }

  return getStageProgressValue(stage);
}

function getScopedProgressValue(
  scopes: readonly AnalysisScopeProgressItem[],
): number {
  const completed = scopes.filter((scope) => scope.status === "completed").length;
  const hasRunning = scopes.some((scope) => scope.status === "running");
  const resolvedUnits = completed + (hasRunning ? 0.45 : 0);
  const ratio = resolvedUnits / scopes.length;

  return Math.min(94, Math.max(8, Math.round(8 + ratio * 86)));
}

function getStageProgressValue(stage: AnalysisStage): number {
  const stageIndex = ANALYSIS_STAGE_ORDER.indexOf(stage);
  if (stageIndex < 0) return 0;

  return Math.max(
    4,
    Math.round((stageIndex / (ANALYSIS_STAGE_ORDER.length - 1)) * 100),
  );
}
