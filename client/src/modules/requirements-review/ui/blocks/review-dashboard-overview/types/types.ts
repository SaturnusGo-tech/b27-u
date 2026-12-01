import type {RequirementsReviewDashboard} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

export type ReviewDashboardOverviewProps = Readonly<{
  dashboard: RequirementsReviewDashboard;
  wikiDocumentationUrl: string | null;
}>;
