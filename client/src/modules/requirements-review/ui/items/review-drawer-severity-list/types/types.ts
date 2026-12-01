import type {ReviewSeverityCounters} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

export type ReviewDrawerSeverityListProps = Readonly<{
  severity: ReviewSeverityCounters;
}>;
