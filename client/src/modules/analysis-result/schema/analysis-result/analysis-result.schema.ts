import {z} from "zod";
import {workspaceUrlSchema} from "@/shared/schema/workspace-url";

import {testCasesArtifactSchema} from "@/modules/test-cases/schema/test-case/test-case.schema";

const evidenceReferenceSchema = z.object({
  evidenceId: z.string().min(1),
  sourceId: z.string().min(1),
  sourceKind: z.enum(["tms", "wiki", "tracker", "generic"]),
  evidenceKind: z.enum([
    "documentation_text",
    "tracker_title",
    "tracker_description",
    "tracker_comment",
    "tracker_history_signal",
    "visual_observation",
  ]),
  label: z.string().min(1),
  quote: z.string().min(1),
  href: workspaceUrlSchema.nullable(),
  deepLinkUrl: workspaceUrlSchema.nullable(),
});

const rawFindingSchema = z.object({
  id: z.string().min(1).optional(),
  title: z.string().min(1),
  description: z.string().min(1),
  impact: z.string().min(1).optional(),
  action: z.string().min(1).optional(),
  severity: z.enum(["low", "medium", "high", "critical"]),
  sourceIds: z.array(z.string().min(1)),
  evidenceRefs: z.array(evidenceReferenceSchema).optional().default([]),
});

const rawQuestionSchema = z.object({
  id: z.string().min(1).optional(),
  question: z.string().min(1),
  rationale: z.string().min(1),
  sourceIds: z.array(z.string().min(1)),
  evidenceRefs: z.array(evidenceReferenceSchema).optional().default([]),
});

const createDefaultRequirementsTaskSummary = () => ({
  title: "Разобранная задача",
  goal: "Sova подготовила review требований по доступным источникам.",
  scope: ["Scope разобран по материалам задачи."],
  actors: [],
  systems: [],
  qaFocus: ["Проверить замечания, вопросы и критичные проверки из review."],
  coverage: "Детализация coverage недоступна для старого результата анализа.",
});

const taskSummarySchema = z.object({
  title: z.string().min(1),
  goal: z.string().min(1),
  scope: z.array(z.string().min(1)).min(1),
  actors: z.array(z.string().min(1)),
  systems: z.array(z.string().min(1)),
  qaFocus: z.array(z.string().min(1)).min(1),
  coverage: z.string().min(1),
});

const taskSummaryPageSchema = z.object({
  status: z.enum([
    "not_requested",
    "skipped",
    "blocked_by_policy",
    "created",
    "updated",
    "failed",
    "conflict",
  ]),
  requested: z.boolean(),
  title: z.string().nullable(),
  rootSlug: z.string().nullable(),
  pageSlug: z.string().nullable(),
  url: workspaceUrlSchema.nullable(),
  errorCode: z.string().nullable(),
  safeMessage: z.string().nullable(),
  completedAt: z.string().datetime(),
});

const reviewAnalyticsFocusPrioritySchema = z.enum([
  "critical",
  "high",
  "medium",
  "low",
]);

const reviewAnalyticsFocusEvidenceSchema = z.object({
  sourceId: z.string().min(1),
  label: z.string().min(1),
  quote: z.string().min(1).optional(),
  url: workspaceUrlSchema.nullable().optional(),
});

const reviewAnalyticsFocusFieldLabelsSchema = z.object({
  summary: z.string().min(1),
  nextAction: z.string().min(1).optional().default("Следующий шаг"),
  owner: z.string().min(1).optional().default("Владелец"),
  decisionQuestion: z.string().min(1).optional().default("Вопрос к решению"),
  qaFocus: z.string().min(1),
  pmAnalystFocus: z.string().min(1),
  businessImpact: z.string().min(1),
  unlocks: z.string().min(1).optional().default("Что разблокирует"),
  sourceIssues: z.string().min(1).optional().default("Связанные findings review"),
  preventedFailure: z.string().min(1),
  evidence: z.string().min(1),
});

const reviewAnalyticsFocusItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  priority: reviewAnalyticsFocusPrioritySchema,
  priorityLabel: z.string().min(1),
  riskZones: z.array(z.string().min(1)).min(1),
  summary: z.string().min(1),
  nextAction: z.string().optional().default(""),
  owner: z.string().optional().default(""),
  decisionQuestion: z.string().optional(),
  qaFocus: z.string().min(1),
  pmAnalystFocus: z.string().min(1),
  businessImpact: z.string().min(1),
  preventedFailure: z.string().min(1),
  unlocks: z.array(z.string().min(1)).optional().default([]),
  sourceIssueIds: z.array(z.string().min(1)).optional().default([]),
  sourceIssueTitles: z.array(z.string().min(1)).optional().default([]),
  evidence: z.array(reviewAnalyticsFocusEvidenceSchema).min(1),
});

const reviewAnalyticsFocusSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().min(1),
  fieldLabels: reviewAnalyticsFocusFieldLabelsSchema,
  groups: z.array(
    z.object({
      id: z.string().min(1),
      title: z.string().min(1),
      subtitle: z.string().min(1),
      items: z.array(reviewAnalyticsFocusItemSchema).min(1),
    }),
  ).min(1),
});

const sourceIndexSchema = z.object({
  primarySourceIds: z.array(z.string().min(1)),
  usedSourceIds: z.array(z.string().min(1)),
});

const documentationSourceReferenceSchema = z.object({
  sourceId: z.string().min(1),
  sourceType: z.enum([
    "epic",
    "issue",
    "comment",
    "wiki",
    "test_case",
    "external_doc",
  ]),
  title: z.string().min(1),
  href: workspaceUrlSchema.nullable(),
  summary: z.string(),
});

const documentationArtifactSchema = z.object({
  draft: z.object({
    format: z.literal("markdown"),
    title: z.string().min(1),
    body: z.string().min(1),
    sourceReferences: z.array(documentationSourceReferenceSchema),
    generatedAt: z.string().datetime(),
  }),
  wikiPublication: z.object({
    status: z.enum([
      "not_requested",
      "skipped",
      "blocked_by_policy",
      "created",
      "updated",
      "failed",
      "conflict",
    ]),
    mode: z.enum(["draft_only", "create_page", "update_existing"]),
    requested: z.boolean(),
    pageSlug: z.string().nullable(),
    url: workspaceUrlSchema.nullable(),
    errorCode: z.string().nullable(),
    safeMessage: z.string().nullable(),
    completedAt: z.string().datetime(),
  }),
});

const tmsPlanPublicationSchema = z.object({
  status: z.enum(["created", "skipped", "failed"]),
  requested: z.boolean(),
  testSuiteId: z.string().nullable(),
  testPlanId: z.string().nullable(),
  testPlanUrl: workspaceUrlSchema.nullable().optional().default(null),
  iterationId: z.string().nullable(),
  linkedTrackerTasksCount: z.number().int().nonnegative(),
  executionStatus: z.enum(["not_requested", "created", "failed"]),
  suiteTitle: z.string().nullable(),
  planTitle: z.string().nullable(),
  suiteExpression: z.string().nullable(),
  errorCode: z.string().nullable(),
  safeMessage: z.string().nullable(),
  completedAt: z.string().datetime(),
});

const tmsPublicationSchema = z.object({
  status: z.enum(["created", "skipped", "failed"]),
  requested: z.boolean(),
  projectId: z.string().min(1),
  workspace: z.string().nullable(),
  testCasesPath: z.string().min(1),
  externalBatchId: z.string().nullable(),
  createdCount: z.number().int().nonnegative(),
  createdTestCaseIds: z.array(z.string().min(1)),
  planPublication: tmsPlanPublicationSchema.nullable().optional().default(null),
  errorCode: z.string().nullable(),
  safeMessage: z.string().nullable(),
  publishedAt: z.string().datetime(),
});

export const requirementsReviewSchema = z.object({
  taskSummary: taskSummarySchema
    .optional()
    .default(createDefaultRequirementsTaskSummary),
  taskSummaryPage: taskSummaryPageSchema.nullable().optional().default(null),
  executiveSummary: z.string().min(1),
  risks: z.array(rawFindingSchema),
  ambiguities: z.array(rawFindingSchema),
  contradictions: z.array(rawFindingSchema),
  gaps: z.array(rawFindingSchema),
  dependencies: z.array(rawFindingSchema),
  nonTestableAreas: z.array(rawFindingSchema),
  criticalChecks: z.array(rawFindingSchema),
  questions: z.array(rawQuestionSchema),
}).transform((review) => ({
  ...review,
  risks: review.risks.map((finding, index) =>
    ensureFindingId("risks", index, finding),
  ),
  ambiguities: review.ambiguities.map((finding, index) =>
    ensureFindingId("ambiguities", index, finding),
  ),
  contradictions: review.contradictions.map((finding, index) =>
    ensureFindingId("contradictions", index, finding),
  ),
  gaps: review.gaps.map((finding, index) =>
    ensureFindingId("gaps", index, finding),
  ),
  dependencies: review.dependencies.map((finding, index) =>
    ensureFindingId("dependencies", index, finding),
  ),
  nonTestableAreas: review.nonTestableAreas.map((finding, index) =>
    ensureFindingId("nonTestableAreas", index, finding),
  ),
  criticalChecks: review.criticalChecks.map((finding, index) =>
    ensureFindingId("criticalChecks", index, finding),
  ),
  questions: review.questions.map((question, index) =>
    ensureQuestionId(index, question),
  ),
}));

function ensureFindingId(
  sectionKey: string,
  index: number,
  finding: z.infer<typeof rawFindingSchema>,
) {
  return {
    ...finding,
    id:
      finding.id ??
      buildFallbackReviewItemId(sectionKey, index, [
        finding.title,
        finding.description,
        finding.severity,
      ]),
  };
}

function ensureQuestionId(
  index: number,
  question: z.infer<typeof rawQuestionSchema>,
) {
  return {
    ...question,
    id:
      question.id ??
      buildFallbackReviewItemId("questions", index, [
        question.question,
        question.rationale,
      ]),
  };
}

function buildFallbackReviewItemId(
  sectionKey: string,
  index: number,
  parts: readonly string[],
): string {
  const hash = parts
    .join("\u0000")
    .split("")
    .reduce((accumulator, char) => {
      const next = (accumulator << 5) - accumulator + char.charCodeAt(0);

      return next | 0;
    }, 0);

  return `review:fallback:${sectionKey}:${index + 1}:${Math.abs(hash).toString(36)}`;
}

const analysisScopeResultSchema = z.object({
  scopeId: z.string().min(1),
  scopeIndex: z.number().int().positive(),
  scopesTotal: z.number().int().positive(),
  trackerKey: z.string().min(1),
  trackerReference: z.string().min(1),
  trackerTitle: z.string().nullable(),
  documentationCount: z.number().int().nonnegative(),
  sourceIndex: sourceIndexSchema,
  requirementsReview: requirementsReviewSchema.nullable(),
  topIssuesRequirementsReview: requirementsReviewSchema
    .nullable()
    .optional()
    .default(null),
  reviewAnalyticsFocus: reviewAnalyticsFocusSchema.nullable().optional().default(null),
  testCases: testCasesArtifactSchema.nullable(),
  documentation: documentationArtifactSchema.nullable().optional().default(null),
  tmsPublication: tmsPublicationSchema.nullable().optional().default(null),
  generatedAt: z.string().datetime(),
});

export const analysisResultSchema = z.object({
  mode: z.enum([
    "requirements_review",
    "requirements_review_and_test_cases",
    "test_cases_only",
  ]),
  sourceIndex: sourceIndexSchema,
  scopes: z.array(analysisScopeResultSchema).min(1),
  requirementsReview: requirementsReviewSchema.nullable(),
  topIssuesRequirementsReview: requirementsReviewSchema
    .nullable()
    .optional()
    .default(null),
  reviewAnalyticsFocus: reviewAnalyticsFocusSchema.nullable().optional().default(null),
  testCases: testCasesArtifactSchema.nullable(),
  documentation: documentationArtifactSchema.nullable().optional().default(null),
  tmsPublication: tmsPublicationSchema.nullable().optional().default(null),
  generatedAt: z.string().datetime(),
});
