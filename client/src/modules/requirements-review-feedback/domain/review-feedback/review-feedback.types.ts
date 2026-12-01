export type ReviewFeedbackVote = "positive" | "negative";

export type ReviewFeedbackItemKind = "finding" | "question";

export type ReviewItemFeedback = Readonly<{
  sessionId: string;
  scopeId: string;
  itemId: string;
  itemKind: ReviewFeedbackItemKind;
  sectionKey: string | null;
  vote: ReviewFeedbackVote;
  reasonCodes: readonly string[];
  comment: string;
  itemTitle: string;
  itemExcerpt: string;
  createdAt: string;
  updatedAt: string;
}>;

export type ReviewFeedbackCollection = Readonly<{
  sessionId: string;
  items: readonly ReviewItemFeedback[];
}>;

export type UpsertReviewItemFeedbackRequest = Readonly<{
  sessionId: string;
  scopeId: string;
  itemId: string;
  itemKind: ReviewFeedbackItemKind;
  sectionKey: string | null;
  vote: ReviewFeedbackVote;
  reasonCodes: readonly string[];
  comment: string;
  itemTitle: string;
  itemExcerpt: string;
}>;
