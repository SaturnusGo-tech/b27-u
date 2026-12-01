import type {CreateAnalysisToastNotifier} from "@/modules/analysis-create/controller/create-analysis-documentation-bindings";
import type {
  CreateAnalysisTaskScopeMode,
  CreateAnalysisTrackerReference,
} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

export type UseCreateAnalysisTrackerReferencesInput = Readonly<{
  notify: CreateAnalysisToastNotifier;
}>;

export type UseCreateAnalysisTrackerReferencesResult = Readonly<{
  trackerDraft: string;
  trackerReferences: readonly CreateAnalysisTrackerReference[];
  taskScopeMode: CreateAnalysisTaskScopeMode;
  pendingTrackerReferences: readonly string[];
  isTrackerTraversalDialogOpen: boolean;
  includeChildTasksForPendingReferences: boolean;
  onTrackerDraftChange: (value: string) => void;
  onTaskScopeModeChange: (value: CreateAnalysisTaskScopeMode) => void;
  onAddTrackerReferences: () => void;
  onRemoveTrackerReference: (reference: string) => void;
  onTrackerTraversalDialogClose: () => void;
  onTrackerTraversalDialogConfirm: () => void;
  onIncludeChildTasksForPendingReferencesChange: (value: boolean) => void;
}>;
