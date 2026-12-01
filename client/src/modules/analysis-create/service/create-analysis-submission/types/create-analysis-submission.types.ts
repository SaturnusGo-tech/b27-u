import type {
  AnalysisLanguage,
  CreateAnalysisDocumentationBinding,
  CreateAnalysisRequest,
  CreateAnalysisTrackerReference,
  CreateAnalysisWikiDocumentationRequest,
} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";
import type {AiModelSelection} from "@/shared/domain/model-selection/model-selection.types";

export type PrepareCreateAnalysisSubmissionInput = Readonly<{
  trackerDraft: string;
  trackerReferences: readonly CreateAnalysisTrackerReference[];
  documentationDraft: string;
  documentationBindings: readonly CreateAnalysisDocumentationBinding[];
  mode: AnalysisMode;
  modelSelection: AiModelSelection;
  language: AnalysisLanguage;
  templateCode: AnalysisTemplateCode | null;
  populateTrackerTask: boolean;
  publishTestCasesToTms: boolean;
  wikiDocumentation: CreateAnalysisWikiDocumentationRequest;
}>;

export type PreparedCreateAnalysisSubmission = Readonly<{
  request: CreateAnalysisRequest;
}>;

export type PrepareCreateAnalysisSubmissionResult =
  | Readonly<{
      status: "invalid";
      validationMessages: readonly string[];
    }>
  | Readonly<{
      status: "ready";
      submission: PreparedCreateAnalysisSubmission;
    }>;
