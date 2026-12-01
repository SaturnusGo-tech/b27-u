import {z} from "zod";

import {TEST_CASE_LIMITS} from "@/modules/test-cases/constants/test-case-limits/test-case-limits.constants";

export const testCaseStepSchema = z.object({
  action: z.string().trim().min(1).max(TEST_CASE_LIMITS.steps.actionMaxLength),
  expectedResult: z.string().trim().min(1).max(TEST_CASE_LIMITS.steps.expectedResultMaxLength),
});

export const generatedTestCaseSchema = z.object({
  id: z.string().trim().regex(/^TC-[A-Z0-9][A-Z0-9-]{1,80}$/),
  title: z.string().trim().min(1).max(TEST_CASE_LIMITS.titleMaxLength),
  objective: z.string().trim().min(1).max(TEST_CASE_LIMITS.objectiveMaxLength),
  preconditions: z.array(z.string().trim().min(1).max(TEST_CASE_LIMITS.preconditions.maxLength)).max(TEST_CASE_LIMITS.preconditions.maxCount),
  steps: z.array(testCaseStepSchema).min(TEST_CASE_LIMITS.steps.minCount).max(TEST_CASE_LIMITS.steps.maxCount),
  priority: z.enum(["low", "medium", "high", "critical"]),
  testType: z.enum(["functional", "negative", "integration", "regression", "boundary"]),
  sourceIds: z.array(z.string().trim().min(1).max(TEST_CASE_LIMITS.sourceIds.maxLength)).min(TEST_CASE_LIMITS.sourceIds.minCount).max(TEST_CASE_LIMITS.sourceIds.maxCount),
});

export const testCasesArtifactSchema = z.object({
  cases: z.array(generatedTestCaseSchema),
});
