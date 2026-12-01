import type {
  RequirementsQuestion,
  ReviewSeverity,
} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import type {
  ReviewFindingSectionDashboard,
  ReviewFindingSectionKey,
  ReviewResponsibilityZone,
} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

export type RequirementsReviewSectionSeverityFilter = "all" | ReviewSeverity;

export type RequirementsReviewZoneFindingTypeFilter =
  | "all"
  | ReviewFindingSectionKey;

export type RequirementsReviewZoneFindingTypeFilterOption = Readonly<{
  value: RequirementsReviewZoneFindingTypeFilter;
  content: string;
}>;

export type RequirementsReviewDrawerDetail =
  | Readonly<{kind: "question"; question: RequirementsQuestion}>
  | Readonly<{kind: "zone"; zone: ReviewResponsibilityZone}>
  | Readonly<{kind: "section"; section: ReviewFindingSectionDashboard}>;
