import type {RequirementsFinding} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import type {RequirementsReviewScopeSourceReference} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";
import type {
  ReviewItemFeedback,
  UpsertReviewItemFeedbackRequest,
} from "@/modules/requirements-review-feedback/domain/review-feedback/review-feedback.types";

export type ReviewDrawerFindingListProps = Readonly<{
  findings: readonly RequirementsFinding[];
  sessionId: string;
  activeScopeId: string;
  sectionKey: string | null;
  sourceReferences: ReadonlyMap<string, RequirementsReviewScopeSourceReference>;
  feedbackByItemId: ReadonlyMap<string, ReviewItemFeedback>;
  feedbackErrorByItemId: ReadonlyMap<string, string>;
  onSubmitReviewItemFeedback: (
    input: UpsertReviewItemFeedbackRequest,
  ) => void;
  isFiltered?: boolean;
}>;
