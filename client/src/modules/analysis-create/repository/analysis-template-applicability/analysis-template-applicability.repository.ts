import type {AnalysisTemplateApplicabilityAssessment} from "@/modules/analysis-create/domain/analysis-template-applicability/analysis-template-applicability.types";
import type {AnalysisTemplateApplicabilityRequest} from "@/modules/analysis-create/domain/analysis-template-applicability-request/analysis-template-applicability-request.types";
import {analysisTemplateApplicabilitySchema} from "@/modules/analysis-create/schema";
import {requestJson} from "@/shared/api/http-client/http-client";

/**
 * Оценивает `Analysis Template Applicability` через backend API в контуре сценария запуска анализа.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function assessAnalysisTemplateApplicability(
  request: AnalysisTemplateApplicabilityRequest,
): Promise<AnalysisTemplateApplicabilityAssessment> {
  return requestJson({
    path: "/api/analysis/templates/applicability",
    schema: analysisTemplateApplicabilitySchema,
    init: {
      method: "POST",
      body: JSON.stringify(request),
    },
  });
}
