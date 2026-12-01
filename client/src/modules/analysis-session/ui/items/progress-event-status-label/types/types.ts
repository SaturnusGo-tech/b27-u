import type {ProgressEventStatus} from "@/modules/analysis-session/domain/progress-event/progress-event.types";

export type ProgressEventStatusLabelProps = Readonly<{
  status: ProgressEventStatus;
}>;
