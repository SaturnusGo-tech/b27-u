import type {RequirementsQuestion} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import type {RequirementsReviewScopeSourceReference} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";
import type {
  ReviewItemFeedback,
  UpsertReviewItemFeedbackRequest,
} from "@/modules/requirements-review-feedback/domain/review-feedback/review-feedback.types";

export type ReviewQuestionDrawerBodyProps = Readonly<{
  question: RequirementsQuestion;
  sessionId: string;
  activeScopeId: string;
  sourceReferences: ReadonlyMap<string, RequirementsReviewScopeSourceReference>;
  feedback: ReviewItemFeedback | null;
  feedbackErrorMessage: string | null;
  onSubmitReviewItemFeedback: (
    input: UpsertReviewItemFeedbackRequest,
  ) => void;
}>;
