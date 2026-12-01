import type {AnalysisSession} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";

import {isTerminalSessionStatus} from "../terminal-session-status/terminal-session-status.service";

/**
 * Определяет доступные пользователю действия для текущего состояния analysis session.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function getAnalysisSessionActions(session: AnalysisSession): Readonly<{
  canOpenReview: boolean;
  canOpenCases: boolean;
}> {
  const isSessionReady =
    isTerminalSessionStatus(session.status) && session.status !== "failed";

  return {
    canOpenReview: session.mode !== "test_cases_only" && isSessionReady,
    canOpenCases: session.mode !== "requirements_review" && isSessionReady,
  };
}
