import type {ProgressEvent} from "@/modules/analysis-session/domain/progress-event/progress-event.types";

export type ProgressEventDiagnosticActionsProps = Readonly<{
  event: ProgressEvent;
}>;
