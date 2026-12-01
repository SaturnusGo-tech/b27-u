import {z} from "zod";
import {workspaceUrlSchema} from "@/shared/schema/workspace-url";

import type {AnalysisHistoryPage} from "@/modules/analysis-history/domain";
import type {AnalysisAgentRunMetadata} from "@/shared/domain/agent-mode";

const analysisHistoryExecutorSchema = z.object({
  userId: z.string().min(1),
  displayName: z.string().nullable(),
  avatarUrl: z
    .string()
    .nullable()
    .transform((value) => value?.trim() || null),
});

const fallbackAgentMode = {
  enabled: true,
  executionMode: "internal" as const,
  label: "Модели с открытыми весами",
  models: [],
};

const analysisAgentModelSchema = z
  .object({
    providerScope: z.enum(["internal", "external"]).default("internal"),
    modelId: z.string().min(1),
    label: z.string().min(1).optional(),
    routeLabel: z.string().min(1).optional(),
    roleLabels: z.array(z.string().min(1)).optional(),
  })
  .transform((model) => ({
    providerScope: model.providerScope,
    modelId:
      model.providerScope === "external" ? "external:auto" : "internal:auto",
    label:
      model.providerScope === "external"
        ? "Коммерческие модели"
        : "Модели с открытыми весами",
    routeLabel:
      model.routeLabel ??
      (model.providerScope === "external"
        ? "Коммерческие модели"
        : "Модели с открытыми весами"),
    roleLabels: model.roleLabels ?? [],
  }));

const analysisAgentModeSchema = z
  .object({
    enabled: z.boolean(),
    executionMode: z.enum(["internal", "external"]),
    label: z.string().min(1),
    models: z.array(analysisAgentModelSchema).catch([]).default([]),
  })
  .transform((agentMode) => ({
    enabled: agentMode.enabled,
    executionMode: agentMode.executionMode,
    label: agentMode.label,
    models: agentMode.models,
  }));

const analysisAgentModeWithFallbackSchema = z
  .unknown()
  .transform((agentMode): AnalysisAgentRunMetadata => {
    const parsed = analysisAgentModeSchema.safeParse(
      agentMode ?? fallbackAgentMode,
    );

    return parsed.success ? parsed.data : fallbackAgentMode;
  });

const analysisHistoryItemSchema = z.object({
  sessionId: z.string().uuid(),
  historyKey: z.string().min(1),
  mode: z.enum([
    "requirements_review",
    "requirements_review_and_test_cases",
    "test_cases_only",
  ]),
  status: z.enum([
    "created",
    "running",
    "completed",
    "completed_with_warnings",
    "failed",
    "cancelled",
  ]),
  taskTitle: z.string().min(1),
  displayName: z.string().min(1),
  executor: analysisHistoryExecutorSchema,
  agentMode: analysisAgentModeWithFallbackSchema,
  hasRequirementsReview: z.boolean(),
  hasTestCases: z.boolean(),
  tmsTestPlanUrl: workspaceUrlSchema.nullable().optional().default(null),
  startedAt: z.string().min(1),
  completedAt: z.string().min(1).nullable(),
});

export const analysisHistoryPageSchema = z
  .object({
    items: z.array(analysisHistoryItemSchema),
    nextCursor: z.string().min(1).nullable(),
  })
  .transform((page): AnalysisHistoryPage => page as AnalysisHistoryPage);
