import type {AnalysisTemplateCatalogItem} from "@/modules/analysis-create/domain/analysis-template/analysis-template.types";
import type {CreateAnalysisWikiDocumentationRequest} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";

export type CreateAnalysisRequirementsPanelProps = Readonly<{
  mode: AnalysisMode;
  templates: readonly AnalysisTemplateCatalogItem[];
  selectedTemplateCode: AnalysisTemplateCode | null;
  isTemplatesLoading: boolean;
  templatesErrorMessage: string | null;
  populateTrackerTask: boolean;
  publishTestCasesToTms: boolean;
  wikiDocumentation: CreateAnalysisWikiDocumentationRequest;
  isWikiTitleSuggestionPending: boolean;
  canSuggestWikiTitle: boolean;
  onModeChange: (value: AnalysisMode) => void;
  onTemplateSelect: (value: AnalysisTemplateCode) => void;
  onTemplatesRetry: () => void;
  onPopulateTrackerTaskChange: (value: boolean) => void;
  onPublishTestCasesToTmsChange: (value: boolean) => void;
  onWikiDocumentationChange: (
    value: CreateAnalysisWikiDocumentationRequest,
  ) => void;
  onSuggestWikiDocumentationTitle: () => void;
}>;
