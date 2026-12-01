export type CreateAnalysisTrackerTraversalDialogProps = Readonly<{
  open: boolean;
  includeChildTasks: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onIncludeChildTasksChange: (value: boolean) => void;
}>;
