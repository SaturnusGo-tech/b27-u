import type {CreateAnalysisToastNotifier} from "@/modules/analysis-create/controller/create-analysis-documentation-bindings";
import type {AnalysisSessionPreflightAssessment} from "@/modules/analysis-create/domain/analysis-session-preflight/analysis-session-preflight.types";
import type {CreateAnalysisRequest} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import type {PrepareCreateAnalysisSubmissionInput} from "@/modules/analysis-create/service/create-analysis-submission";

export type CreateAnalysisApplicabilityDialogStatus = "warning" | "blocked";

export type CreateAnalysisApplicabilityDialogState = Readonly<{
  status: CreateAnalysisApplicabilityDialogStatus;
  messages: readonly string[];
}>;

export type CreateAnalysisPreflightDialogState = Readonly<{
  assessment: AnalysisSessionPreflightAssessment;
  displayName: string;
}>;

export type UseCreateAnalysisSubmissionGuardInput = Readonly<{
  notify: CreateAnalysisToastNotifier;
  onCreate: (request: CreateAnalysisRequest) => void;
  onOpenExistingSession: (sessionId: string) => void;
}>;

export type UseCreateAnalysisSubmissionGuardResult = Readonly<{
  isApplicabilityPending: boolean;
  isPreflightPending: boolean;
  applicabilityDialog: CreateAnalysisApplicabilityDialogState | null;
  preflightDialog: CreateAnalysisPreflightDialogState | null;
  onSubmit: (input: PrepareCreateAnalysisSubmissionInput) => void;
  onApplicabilityDialogClose: () => void;
  onApplicabilityWarningConfirm: () => void;
  onPreflightDialogClose: () => void;
  onPreflightWarningConfirm: () => void;
  onPreflightDisplayNameChange: (value: string) => void;
  onPreflightLaunchAllowedScopes: () => void;
  onPreflightOpenExistingSession: () => void;
}>;
