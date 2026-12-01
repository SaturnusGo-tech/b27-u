import type {DocumentationSourceKind} from "@/modules/analysis-create/domain/documentation-source/documentation-source.types";
import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";
import type {AiModelSelection} from "@/shared/domain/model-selection/model-selection.types";

export type AnalysisLanguage = "ru" | "en";
export type CreateAnalysisTaskScopeMode = "auto" | "single_task";

export type CreateAnalysisTrackerReference = Readonly<{
  reference: string;
  includeChildTasks: boolean;
}>;

export type CreateAnalysisDocumentationBindingRequest = Readonly<{
  documentationUrl: string;
  trackerReference: string;
}>;

export type CreateAnalysisDocumentationBinding =
  CreateAnalysisDocumentationBindingRequest &
    Readonly<{
      sourceKind: DocumentationSourceKind;
    }>;

export type CreateAnalysisWikiDocumentationMode =
  | "draft_only"
  | "create_page"
  | "update_existing";

export type CreateAnalysisWikiDocumentationRequest = Readonly<{
  writeConsent: boolean;
  mode: CreateAnalysisWikiDocumentationMode;
  targetRootSlug: string | null;
  parentPageSlug: string | null;
  pageSlug: string | null;
  title: string | null;
}>;

export type CreateAnalysisRequest = Readonly<{
  displayName?: string | null;
  trackerReferences: readonly CreateAnalysisTrackerReference[];
  documentationBindings: readonly CreateAnalysisDocumentationBindingRequest[];
  mode: AnalysisMode;
  modelSelection: AiModelSelection;
  language: AnalysisLanguage;
  templateCode?: AnalysisTemplateCode;
  populateTrackerTask: boolean;
  publishTestCasesToTms: boolean;
  wikiDocumentation: CreateAnalysisWikiDocumentationRequest;
  idempotencyKey: string;
}>;

export type CreateAnalysisRequestCore = Omit<CreateAnalysisRequest, "idempotencyKey">;

export type CreateAnalysisFormErrors = Readonly<{
  trackerReferences?: string;
  trackerDraft?: string;
  documentationBindings?: string;
  documentationDraft?: string;
  wikiDocumentation?: string;
}>;
