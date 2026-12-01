import type {RequirementsFinding} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import type {RequirementsReviewSectionSeverityFilter} from "@/modules/requirements-review/domain/review-drawer/review-drawer.types";
import type {RequirementsReviewScopeSourceReference} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";
import type {ReviewFindingSectionDashboard} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";
import type {
  ReviewItemFeedback,
  UpsertReviewItemFeedbackRequest,
} from "@/modules/requirements-review-feedback/domain/review-feedback/review-feedback.types";

export type ReviewSectionDrawerBodyProps = Readonly<{
  section: ReviewFindingSectionDashboard;
  sessionId: string;
  activeScopeId: string;
  sourceReferences: ReadonlyMap<string, RequirementsReviewScopeSourceReference>;
  feedbackByItemId: ReadonlyMap<string, ReviewItemFeedback>;
  feedbackErrorByItemId: ReadonlyMap<string, string>;
  sectionSeverityFilter: RequirementsReviewSectionSeverityFilter;
  visibleSectionFindings: readonly RequirementsFinding[];
  onSubmitReviewItemFeedback: (
    input: UpsertReviewItemFeedbackRequest,
  ) => void;
  onUpdateSectionSeverityFilter: (values: string[]) => void;
}>;
