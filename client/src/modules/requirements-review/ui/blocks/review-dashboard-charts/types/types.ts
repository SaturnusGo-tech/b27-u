import type {
  ReviewFindingSectionDashboard,
  ReviewResponsibilityZone,
  ReviewSeverityCounters,
} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

export type ReviewDashboardChartsProps = Readonly<{
  zones: readonly ReviewResponsibilityZone[];
  severity: ReviewSeverityCounters;
  onOpenSectionDetails: (section: ReviewFindingSectionDashboard) => void;
}>;

export type ReviewSectionLoadSliceCustom = Readonly<{
  sectionKey: ReviewFindingSectionDashboard["key"];
}>;

export type ReviewDashboardChartColors = Readonly<{
  low: string;
  medium: string;
  high: string;
  critical: string;
  sectionLoad: readonly string[];
  zonePriorityShare: readonly [string, string];
}>;
