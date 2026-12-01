import type {
  ReviewDashboardTotals,
  ReviewSourceSummary,
} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

export type ReviewDashboardMetricStripProps = Readonly<{
  totals: ReviewDashboardTotals;
  sources: ReviewSourceSummary;
}>;
