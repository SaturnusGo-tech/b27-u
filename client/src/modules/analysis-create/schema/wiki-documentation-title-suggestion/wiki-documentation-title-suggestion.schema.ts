import {z} from "zod";

export const wikiDocumentationTitleSuggestionSchema = z.object({
  title: z.string().min(1),
  sourceTaskKey: z.string().min(1),
  sourceTaskTitle: z.string().nullable(),
  source: z.enum(["tracker", "fallback"]),
});
