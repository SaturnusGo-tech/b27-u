import type {
  RequirementsReviewSectionSeverityFilter,
  RequirementsReviewZoneFindingTypeFilter,
  RequirementsReviewZoneFindingTypeFilterOption,
} from "@/modules/requirements-review/domain/review-drawer/review-drawer.types";
import type {RequirementsReviewScopeSourceReference} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";
import type {
  ReviewFindingSectionDashboard,
  ReviewResponsibilityZone,
} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";
import type {
  ReviewItemFeedback,
  UpsertReviewItemFeedbackRequest,
} from "@/modules/requirements-review-feedback/domain/review-feedback/review-feedback.types";

export type ReviewZoneDrawerBodyProps = Readonly<{
  zone: ReviewResponsibilityZone;
  sessionId: string;
  activeScopeId: string;
  sourceReferences: ReadonlyMap<string, RequirementsReviewScopeSourceReference>;
  feedbackByItemId: ReadonlyMap<string, ReviewItemFeedback>;
  feedbackErrorByItemId: ReadonlyMap<string, string>;
  zoneFindingTypeFilter: RequirementsReviewZoneFindingTypeFilter;
  zoneFindingTypeFilterOptions: readonly RequirementsReviewZoneFindingTypeFilterOption[];
  zoneSeverityFilter: RequirementsReviewSectionSeverityFilter;
  visibleZoneSections: readonly ReviewFindingSectionDashboard[];
  visibleZoneFindingsCount: number;
  onSubmitReviewItemFeedback: (
    input: UpsertReviewItemFeedbackRequest,
  ) => void;
  onUpdateZoneFindingTypeFilter: (values: string[]) => void;
  onUpdateZoneSeverityFilter: (values: string[]) => void;
}>;
