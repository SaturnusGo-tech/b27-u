import {z} from "zod";

export const analysisProblemSchema = z.object({
  id: z.string().min(1),
  source: z.enum(["ai_healthcheck", "ai_runtime"]),
  severity: z.enum(["warning", "critical"]),
  status: z.enum(["active", "resolved"]),
  title: z.string().min(1),
  message: z.string().min(1),
  code: z.string().min(1),
  model: z.string().nullable(),
  provider: z.string().nullable(),
  role: z.string().nullable(),
  statusCode: z.number().int().nullable(),
  count: z.number().int().positive(),
  firstSeenAt: z.string().min(1),
  lastSeenAt: z.string().min(1),
  resolvedAt: z.string().nullable(),
  details: z.record(z.union([z.string(), z.number(), z.boolean(), z.null()])),
});

export const analysisProblemsSummarySchema = z.object({
  generatedAt: z.string().min(1),
  total: z.number().int().nonnegative(),
  criticalCount: z.number().int().nonnegative(),
  warningCount: z.number().int().nonnegative(),
  problems: z.array(analysisProblemSchema),
});

export const aiProviderReadinessSnapshotSchema = z.object({
  providerScope: z.enum(["internal", "external", "all"]),
  status: z.enum(["ready", "waiting", "blocked", "disabled", "unknown"]),
  ok: z.boolean(),
  retryable: z.boolean(),
  checkedAt: z.string().nullable(),
  nextCheckAt: z.string().nullable(),
  endpoint: z.string(),
  statusCode: z.number().int().nullable(),
  code: z.string().nullable(),
  message: z.string(),
  reason: z.string().nullable(),
  blockedUntil: z.string().nullable(),
});
