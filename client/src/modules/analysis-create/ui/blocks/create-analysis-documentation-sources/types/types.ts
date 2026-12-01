   export type CreateAnalysisDocumentationSourcesProps = Readonly<{
    isDocumentationEditorExpanded: boolean;
    documentationDraft: string;
    onDocumentationEditorToggle: () => void;
    onDocumentationDraftChange: (value: string) => void;
    onAddDocumentationDraft: () => Promise<void>;
  }>;
