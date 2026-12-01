import type {ReviewSourceSummary} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

export type ReviewDashboardSourceSummaryProps = Readonly<{
  sources: ReviewSourceSummary;
}>;
