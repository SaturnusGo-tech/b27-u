import type {RequirementsReviewScopeSourceReference} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";
import type {ReviewFindingSectionDashboard} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";
import type {
  ReviewItemFeedback,
  UpsertReviewItemFeedbackRequest,
} from "@/modules/requirements-review-feedback/domain/review-feedback/review-feedback.types";

export type ReviewZoneSectionListProps = Readonly<{
  sections: readonly ReviewFindingSectionDashboard[];
  sessionId: string;
  activeScopeId: string;
  sourceReferences: ReadonlyMap<string, RequirementsReviewScopeSourceReference>;
  feedbackByItemId: ReadonlyMap<string, ReviewItemFeedback>;
  feedbackErrorByItemId: ReadonlyMap<string, string>;
  onSubmitReviewItemFeedback: (
    input: UpsertReviewItemFeedbackRequest,
  ) => void;
}>;
