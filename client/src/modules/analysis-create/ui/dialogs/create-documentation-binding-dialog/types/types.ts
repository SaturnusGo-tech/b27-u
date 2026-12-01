import type {PendingDocumentationBinding} from "@/modules/analysis-create/controller/create-analysis-documentation-bindings";
import type {CreateAnalysisTrackerReference} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

export type CreateDocumentationBindingDialogProps = Readonly<{
  open: boolean;
  pendingBindings: readonly PendingDocumentationBinding[];
  trackerReferences: readonly CreateAnalysisTrackerReference[];
  onClose: () => void;
  onConfirm: () => void;
  onTrackerReferenceChange: (
    documentationUrl: string,
    trackerReference: string | null,
  ) => void;
}>;
