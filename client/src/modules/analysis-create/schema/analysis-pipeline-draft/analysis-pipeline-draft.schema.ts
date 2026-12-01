import {z} from "zod";

const nodeSchema = z.object({
  id: z.string().min(1),
  kind: z.enum([
    "start",
    "tracker",
    "comment",
    "attachment",
    "image",
    "history",
    "context",
    "browser",
    "agent",
    "artifact",
    "publication",
    "ready",
  ]),
  tone: z.enum(["neutral", "blue", "green", "amber", "violet"]),
  label: z.string().min(1),
  subtitle: z.string(),
  x: z.number(),
  y: z.number(),
});

const edgeSchema = z.object({
  id: z.string().min(1),
  from: z.string().min(1),
  to: z.string().min(1),
  label: z.string().nullable(),
});

export const analysisPipelineDraftSchema = z.object({
  pipelineId: z.string().min(1),
  title: z.string().min(1),
  status: z.literal("draft"),
  nodes: z.array(nodeSchema),
  edges: z.array(edgeSchema),
  summary: z.object({
    trackerReferencesCount: z.number().int().nonnegative(),
    documentationBindingsCount: z.number().int().nonnegative(),
    mode: z.string().min(1),
    language: z.enum(["ru", "en"]),
    populateTrackerTask: z.boolean(),
    publishTestCasesToTms: z.boolean(),
    wikiWriteConsent: z.boolean(),
  }),
});
