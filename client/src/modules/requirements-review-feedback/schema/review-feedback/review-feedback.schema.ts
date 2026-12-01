import {z} from "zod";

export const reviewItemFeedbackSchema = z.object({
  sessionId: z.string().min(1),
  scopeId: z.string().min(1),
  itemId: z.string().min(1),
  itemKind: z.enum(["finding", "question"]),
  sectionKey: z.string().nullable(),
  vote: z.enum(["positive", "negative"]),
  reasonCodes: z.array(z.string()),
  comment: z.string(),
  itemTitle: z.string(),
  itemExcerpt: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const reviewFeedbackCollectionSchema = z.object({
  sessionId: z.string().min(1),
  items: z.array(reviewItemFeedbackSchema),
});
