import type {AnalysisTemplateApplicabilityAssessment} from "@/modules/analysis-create/domain/analysis-template-applicability/analysis-template-applicability.types";
import type {AnalysisTemplateApplicabilityRequest} from "@/modules/analysis-create/domain/analysis-template-applicability-request/analysis-template-applicability-request.types";
import {assessAnalysisTemplateApplicability as assessAnalysisTemplateApplicabilityRepository} from "@/modules/analysis-create/repository/analysis-template-applicability/analysis-template-applicability.repository";

/**
 * Оценивает `Analysis Template Applicability` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function assessAnalysisTemplateApplicability(
  request: AnalysisTemplateApplicabilityRequest,
): Promise<AnalysisTemplateApplicabilityAssessment> {
  return assessAnalysisTemplateApplicabilityRepository(request);
}
