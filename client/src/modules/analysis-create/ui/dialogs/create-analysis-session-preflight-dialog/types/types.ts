import type {AnalysisSessionPreflightAssessment} from "@/modules/analysis-create/domain/analysis-session-preflight/analysis-session-preflight.types";

export type CreateAnalysisSessionPreflightDialogProps = Readonly<{
  open: boolean;
  assessment: AnalysisSessionPreflightAssessment | null;
  displayName: string;
  onDisplayNameChange: (value: string) => void;
  onClose: () => void;
  onWarningConfirm: () => void;
  onLaunchAllowedScopes: () => void;
  onOpenExistingSession: () => void;
}>;
