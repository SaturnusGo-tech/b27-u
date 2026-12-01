import type {
  CreateAnalysisDocumentationBindingRequest,
  CreateAnalysisTrackerReference,
} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";

export type AnalysisTemplateApplicabilityRequest = Readonly<{
  trackerReferences: readonly CreateAnalysisTrackerReference[];
  documentationBindings: readonly CreateAnalysisDocumentationBindingRequest[];
  mode: AnalysisMode;
  templateCode?: AnalysisTemplateCode;
}>;
