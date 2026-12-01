import {z} from "zod";
import {workspaceUrlSchema} from "@/shared/schema/workspace-url";

import {analysisResultSchema} from "@/modules/analysis-result/schema/analysis-result/analysis-result.schema";
import {analysisPipelineDraftSchema} from "@/modules/analysis-create/schema/analysis-pipeline-draft/analysis-pipeline-draft.schema";
import {ANALYSIS_TEMPLATE_CODES} from "@/shared/domain/analysis-template-code/analysis-template-code.types";

const modeSchema = z.enum([
  "requirements_review",
  "requirements_review_and_test_cases",
  "test_cases_only",
]);

const sessionStatusSchema = z.enum([
  "created",
  "running",
  "completed",
  "completed_with_warnings",
  "failed",
  "cancelled",
]);

const sessionStageSchema = z.enum([
  "session_created",
  "request_validated",
  "references_normalized",
  "tracker_acquisition",
  "documentation_acquisition",
  "context_assembly",
  "requirements_review",
  "test_cases_generation",
  "output_validation",
  "persistence",
  "finished",
]);

const trackerReferenceSchema = z.object({
  reference: z.string().min(1),
  includeChildTasks: z.boolean(),
});

const documentationBindingSchema = z.object({
  documentationUrl: workspaceUrlSchema,
  trackerReference: z.string().min(1),
});

const templateSelectionSchema = z.object({
  code: z.enum(ANALYSIS_TEMPLATE_CODES),
  version: z.string().min(1),
});

const modelSelectionSchema = z.object({
  mode: z.enum(["internal", "external"]),
  modelId: z.string().min(1),
});

const wikiDocumentationRequestSchema = z
  .object({
    writeConsent: z.boolean(),
    mode: z.enum(["draft_only", "create_page", "update_existing"]),
    targetRootSlug: z.string().nullable(),
    parentPageSlug: z.string().nullable(),
    pageSlug: z.string().nullable(),
    title: z.string().nullable(),
  })
  .optional()
  .default({
    writeConsent: false,
    mode: "draft_only",
    targetRootSlug: null,
    parentPageSlug: null,
    pageSlug: null,
    title: null,
  });

const analysisSessionRequestSchema = z
  .object({
    displayName: z.string().min(1).nullable().optional().default(null),
    trackerReferences: z.array(trackerReferenceSchema),
    documentationBindings: z.array(documentationBindingSchema),
    mode: modeSchema,
    modelSelection: modelSelectionSchema,
    language: z.enum(["ru", "en"]),
    template: templateSelectionSchema,
    populateTrackerTask: z.boolean().optional(),
    publishTestCasesToTms: z.boolean().optional().default(false),
    wikiDocumentation: wikiDocumentationRequestSchema,
    idempotencyKey: z.string().nullable(),
  })
  .transform((request) => ({
    ...request,
    populateTrackerTask: request.populateTrackerTask ?? false,
    publishTestCasesToTms: request.publishTestCasesToTms ?? false,
  }));

export const analysisSessionSchema = z.object({
  sessionId: z.string().uuid(),
  mode: modeSchema,
  status: sessionStatusSchema,
  stage: sessionStageSchema,
  revision: z.number().int().nonnegative(),
  idempotencyKey: z.string().nullable(),

  request: analysisSessionRequestSchema,

  sourceContext: z.unknown().nullable(),
  result: analysisResultSchema.nullable(),

  warnings: z.array(
    z.object({
      code: z.string().min(1),
      message: z.string().min(1),
      sourceId: z.string().min(1).optional(),
    }),
  ),

  error: z
    .object({
      code: z.string().min(1),
      message: z.string().min(1),
    })
    .nullable(),

  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  completedAt: z.string().datetime().nullable(),

  workflow: analysisPipelineDraftSchema.optional(),
});
