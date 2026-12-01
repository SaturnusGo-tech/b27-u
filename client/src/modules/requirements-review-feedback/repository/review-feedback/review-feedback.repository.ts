import type {
  ReviewFeedbackCollection,
  ReviewItemFeedback,
  UpsertReviewItemFeedbackRequest,
} from "@/modules/requirements-review-feedback/domain/review-feedback/review-feedback.types";
import {
  reviewFeedbackCollectionSchema,
  reviewItemFeedbackSchema,
} from "@/modules/requirements-review-feedback/schema/review-feedback/review-feedback.schema";
import {requestJson} from "@/shared/api/http-client/http-client";

export function getReviewFeedback(
  sessionId: string,
): Promise<ReviewFeedbackCollection> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(sessionId)}/review-feedback`,
    schema: reviewFeedbackCollectionSchema,
  });
}

export function upsertReviewItemFeedback(
  input: UpsertReviewItemFeedbackRequest,
): Promise<ReviewItemFeedback> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(input.sessionId)}/review-feedback/${encodeURIComponent(input.itemId)}`,
    schema: reviewItemFeedbackSchema,
    init: {
      method: "PUT",
      body: JSON.stringify({
        scopeId: input.scopeId,
        itemKind: input.itemKind,
        sectionKey: input.sectionKey,
        vote: input.vote,
        reasonCodes: input.reasonCodes,
        comment: input.comment,
        itemTitle: input.itemTitle,
        itemExcerpt: input.itemExcerpt,
      }),
    },
  });
}
