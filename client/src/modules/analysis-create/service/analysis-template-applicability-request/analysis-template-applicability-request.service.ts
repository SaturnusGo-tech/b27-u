import type {AnalysisTemplateApplicabilityRequest} from "@/modules/analysis-create/domain/analysis-template-applicability-request/analysis-template-applicability-request.types";
import type {CreateAnalysisRequest} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

/**
 * Преобразует `Analysis Template Applicability Request` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function toAnalysisTemplateApplicabilityRequest(
  request: CreateAnalysisRequest,
): AnalysisTemplateApplicabilityRequest {
  return {
    trackerReferences: request.trackerReferences,
    documentationBindings: request.documentationBindings,
    mode: request.mode,
    ...(request.templateCode ? {templateCode: request.templateCode} : {}),
  };
}
