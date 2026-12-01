import type {PendingDocumentationBinding} from "@/modules/analysis-create/controller/create-analysis-documentation-bindings";
import type {
  CreateAnalysisApplicabilityDialogState,
  CreateAnalysisPreflightDialogState,
} from "@/modules/analysis-create/controller/create-analysis-submission-guard";
import type {AnalysisTemplateCatalogItem} from "@/modules/analysis-create/domain/analysis-template/analysis-template.types";
import type {AiModelOption} from "@/modules/analysis-create/constants";
import type {
  AnalysisLanguage,
  CreateAnalysisDocumentationBinding,
  CreateAnalysisTaskScopeMode,
  CreateAnalysisTrackerReference,
  CreateAnalysisWikiDocumentationRequest,
} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";
import type {AiModelSelection} from "@/shared/domain/model-selection/model-selection.types";

export type CreateAnalysisFormProps = Readonly<{
  trackerDraft: string;
  trackerReferences: readonly CreateAnalysisTrackerReference[];
  isDocumentationEditorExpanded: boolean;
  documentationDraft: string;
  documentationBindings: readonly CreateAnalysisDocumentationBinding[];
  pendingDocumentationBindings: readonly PendingDocumentationBinding[];
  mode: AnalysisMode;
  modelSelection: AiModelSelection;
  modelSelectionLabel: string;
  internalModelOptions: readonly AiModelOption[];
  externalModelOptions: readonly AiModelOption[];
  language: AnalysisLanguage;
  taskScopeMode: CreateAnalysisTaskScopeMode;
  populateTrackerTask: boolean;
  publishTestCasesToTms: boolean;
  wikiDocumentation: CreateAnalysisWikiDocumentationRequest;
  isWikiTitleSuggestionPending: boolean;
  canSuggestWikiTitle: boolean;
  templates: readonly AnalysisTemplateCatalogItem[];
  selectedTemplate: AnalysisTemplateCatalogItem | null;
  selectedTemplateCode: AnalysisTemplateCode | null;
  isTemplatesLoading: boolean;
  templatesErrorMessage: string | null;
  isTemplateCatalogDialogOpen: boolean;
  applicabilityDialog: CreateAnalysisApplicabilityDialogState | null;
  preflightDialog: CreateAnalysisPreflightDialogState | null;
  isTrackerTraversalDialogOpen: boolean;
  includeChildTasksForPendingReferences: boolean;
  isDocumentationBindingDialogOpen: boolean;
  runtimeSessionId: string | null;
  isLaunchPending: boolean;
  onTrackerDraftChange: (value: string) => void;
  onAddTrackerReferences: () => void;
  onRemoveTrackerReference: (reference: string) => void;
  onDocumentationEditorToggle: () => void;
  onDocumentationDraftChange: (value: string) => void;
  onAddDocumentationDraft: () => Promise<void>;
  onRemoveDocumentationBinding: (
    binding: CreateAnalysisDocumentationBinding,
  ) => void;
  onModeChange: (value: AnalysisMode) => void;
  onModelModeSelect: (value: AiModelSelection["mode"]) => void;
  onInternalModelSelect: (modelId: string) => void;
  onLanguageChange: (value: AnalysisLanguage) => void;
  onTaskScopeModeChange: (value: CreateAnalysisTaskScopeMode) => void;
  onPopulateTrackerTaskChange: (value: boolean) => void;
  onPublishTestCasesToTmsChange: (value: boolean) => void;
  onWikiDocumentationChange: (
    value: CreateAnalysisWikiDocumentationRequest,
  ) => void;
  onSuggestWikiDocumentationTitle: () => void;
  onTemplateCatalogDialogOpen: () => void;
  onTemplateCatalogDialogClose: () => void;
  onTemplateSelect: (code: AnalysisTemplateCode) => void;
  onTemplatesRetry: () => void;
  onApplicabilityDialogClose: () => void;
  onApplicabilityWarningConfirm: () => void;
  onPreflightDialogClose: () => void;
  onPreflightWarningConfirm: () => void;
  onPreflightDisplayNameChange: (value: string) => void;
  onPreflightLaunchAllowedScopes: () => void;
  onPreflightOpenExistingSession: () => void;
  onTrackerTraversalDialogClose: () => void;
  onTrackerTraversalDialogConfirm: () => void;
  onIncludeChildTasksForPendingReferencesChange: (value: boolean) => void;
  onDocumentationBindingDialogClose: () => void;
  onDocumentationBindingDialogConfirm: () => void;
  onPendingDocumentationTrackerReferenceChange: (
    documentationUrl: string,
    trackerReference: string | null,
  ) => void;
  onSubmit: () => void;
}>;

export type CreateAnalysisFormPortalRoots = Readonly<{
  requirementsPanelRoot: HTMLElement | null;
  languagePanelRoot: HTMLElement | null;
  submitSlotRoot: HTMLElement | null;
}>;
