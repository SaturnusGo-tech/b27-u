   import type {
    CreateAnalysisDocumentationBinding,
    CreateAnalysisTrackerReference,
  } from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
  
  export type CreateAnalysisContextStepProps = Readonly<{
    trackerDraft: string;
    trackerReferences: readonly CreateAnalysisTrackerReference[];
    isDocumentationEditorExpanded: boolean;
    documentationDraft: string;
    documentationBindings: readonly CreateAnalysisDocumentationBinding[];
    onTrackerDraftChange: (value: string) => void;
    onAddTrackerReferences: () => void;
    onRemoveTrackerReference: (reference: string) => void;
    onDocumentationEditorToggle: () => void;
    onDocumentationDraftChange: (value: string) => void;
    onAddDocumentationDraft: () => Promise<void>;
    onRemoveDocumentationBinding: (
      binding: CreateAnalysisDocumentationBinding,
    ) => void;
  }>;
