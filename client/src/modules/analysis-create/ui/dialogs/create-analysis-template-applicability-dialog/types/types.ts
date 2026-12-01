import type {CreateAnalysisApplicabilityDialogStatus} from "@/modules/analysis-create/controller/create-analysis-submission-guard";

export type CreateAnalysisTemplateApplicabilityDialogProps = Readonly<{
  open: boolean;
  status: CreateAnalysisApplicabilityDialogStatus;
  messages: readonly string[];
  onClose: () => void;
  onWarningConfirm: () => void;
}>;
