import {
  ANALYSIS_PROGRESS_EVENT_STATUS_LABELS,
  ANALYSIS_STAGE_LABELS,
  ANALYSIS_STAGE_ORDER,
} from "@/modules/analysis-session/constants/analysis-session-labels/analysis-session-labels.constants";
import type {
  ProgressEventStatus,
} from "@/modules/analysis-session/domain/progress-event/progress-event.types";

export const ANALYSIS_PROGRESS_STATUS_FILTER_ALL = "all" as const;
export const ANALYSIS_PROGRESS_STAGE_FILTER_ALL = "all" as const;

const PROGRESS_EVENT_STATUS_ORDER: readonly ProgressEventStatus[] = [
  "info",
  "started",
  "completed",
  "warning",
  "failed",
  "cancelled",
];

export const ANALYSIS_PROGRESS_STATUS_FILTER_OPTIONS = [
  {
    value: ANALYSIS_PROGRESS_STATUS_FILTER_ALL,
    content: "Все статусы",
  },
  ...PROGRESS_EVENT_STATUS_ORDER.map((status) => ({
    value: status,
    content: ANALYSIS_PROGRESS_EVENT_STATUS_LABELS[status],
  })),
];

export const ANALYSIS_PROGRESS_STAGE_FILTER_OPTIONS = [
  {
    value: ANALYSIS_PROGRESS_STAGE_FILTER_ALL,
    content: "Все этапы",
  },
  ...ANALYSIS_STAGE_ORDER.map((stage) => ({
    value: stage,
    content: ANALYSIS_STAGE_LABELS[stage],
  })),
];
