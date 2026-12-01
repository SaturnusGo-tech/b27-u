import type {AnalysisSession} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";
import {createAnalysisSession as createAnalysisSessionRepository} from "@/modules/analysis-create/repository/create-analysis-session/create-analysis-session.repository";
import type {CreateAnalysisRequest} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

/**
 * Формирует `Analysis Session` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function createAnalysisSession(
  request: CreateAnalysisRequest,
): Promise<AnalysisSession> {
  return createAnalysisSessionRepository(request);
}
