import type {
  CreateAnalysisDocumentationBinding,
  CreateAnalysisTrackerReference,
} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import type {DocumentationSourceKind} from "@/modules/analysis-create/domain/documentation-source/documentation-source.types";

export type CreateAnalysisToastTheme = "success" | "warning" | "danger";

export type CreateAnalysisToastNotifier = (
  name: string,
  title: string,
  content: string,
  theme: CreateAnalysisToastTheme,
) => void;

export type PendingDocumentationBinding = Readonly<{
  documentationUrl: string;
  sourceKind: DocumentationSourceKind;
  trackerReference: string | null;
}>;

export type UseCreateAnalysisDocumentationBindingsInput = Readonly<{
  trackerReferences: readonly CreateAnalysisTrackerReference[];
  notify: CreateAnalysisToastNotifier;
}>;

export type UseCreateAnalysisDocumentationBindingsResult = Readonly<{
  isDocumentationEditorExpanded: boolean;
  documentationDraft: string;
  documentationBindings: readonly CreateAnalysisDocumentationBinding[];
  pendingDocumentationBindings: readonly PendingDocumentationBinding[];
  isDocumentationBindingDialogOpen: boolean;
  onDocumentationEditorToggle: () => void;
  onDocumentationDraftChange: (value: string) => void;
  onAddDocumentationDraft: () => Promise<void>;
  onDocumentationBindingDialogClose: () => void;
  onDocumentationBindingDialogConfirm: () => void;
  onPendingDocumentationTrackerReferenceChange: (
    documentationUrl: string,
    trackerReference: string | null,
  ) => void;
  onRemoveDocumentationBinding: (
    binding: CreateAnalysisDocumentationBinding,
  ) => void;
  removeBindingsForTrackerReference: (trackerReference: string) => void;
}>;
