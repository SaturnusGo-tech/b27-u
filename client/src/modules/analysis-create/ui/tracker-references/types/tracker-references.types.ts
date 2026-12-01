   import type {
    CreateAnalysisDocumentationBinding,
    CreateAnalysisTrackerReference,
  } from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
  
  export type TrackerReferencesProps = Readonly<{
    items: readonly CreateAnalysisTrackerReference[];
    documentationBindings: readonly CreateAnalysisDocumentationBinding[];
    onRemove: (reference: string) => void;
    onRemoveDocumentationBinding: (
      binding: CreateAnalysisDocumentationBinding,
    ) => void;
  }>;
