import type {
  ProgressEvent,
  ProgressEventStageFilter,
  ProgressEventStatusFilter,
} from "@/modules/analysis-session/domain/progress-event/progress-event.types";

export type AnalysisProgressListingProps = Readonly<{
  events: readonly ProgressEvent[];
  totalEventsCount: number;
  visibleEventsCount: number;
  searchValue: string;
  statusFilter: ProgressEventStatusFilter;
  stageFilter: ProgressEventStageFilter;
  onSearchValueChange: (value: string) => void;
  onStatusFilterChange: (value: ProgressEventStatusFilter) => void;
  onStageFilterChange: (value: ProgressEventStageFilter) => void;
}>;
