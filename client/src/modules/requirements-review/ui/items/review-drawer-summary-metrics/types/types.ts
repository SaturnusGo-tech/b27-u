import type {ReviewSeverityCounters} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

export type ReviewDrawerSummaryMetricsProps = Readonly<{
  severity: ReviewSeverityCounters;
  sectionsCount?: number;
  isZone?: boolean;
}>;
