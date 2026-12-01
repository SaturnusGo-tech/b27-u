import type {AnalysisSessionPreflightAssessment} from "@/modules/analysis-create/domain/analysis-session-preflight/analysis-session-preflight.types";
import type {CreateAnalysisRequest} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import {inspectAnalysisSessionPreflight as inspectAnalysisSessionPreflightRepository} from "@/modules/analysis-create/repository/analysis-session-preflight/analysis-session-preflight.repository";

/**
 * Запрашивает и нормализует `Analysis Session Preflight` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function inspectAnalysisSessionPreflight(
  request: CreateAnalysisRequest,
): Promise<AnalysisSessionPreflightAssessment> {
  return inspectAnalysisSessionPreflightRepository(request);
}
