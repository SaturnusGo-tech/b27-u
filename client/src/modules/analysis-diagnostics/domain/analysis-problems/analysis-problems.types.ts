export type AnalysisProblemSource = "ai_healthcheck" | "ai_runtime";

export type AnalysisProblemSeverity = "warning" | "critical";

export type AnalysisProblem = Readonly<{
  id: string;
  source: AnalysisProblemSource;
  severity: AnalysisProblemSeverity;
  status: "active" | "resolved";
  title: string;
  message: string;
  code: string;
  model: string | null;
  provider: string | null;
  role: string | null;
  statusCode: number | null;
  count: number;
  firstSeenAt: string;
  lastSeenAt: string;
  resolvedAt: string | null;
  details: Readonly<Record<string, string | number | boolean | null>>;
}>;

export type AnalysisProblemsSummary = Readonly<{
  generatedAt: string;
  total: number;
  criticalCount: number;
  warningCount: number;
  problems: readonly AnalysisProblem[];
}>;

export type AiProviderReadinessStatus =
  | "ready"
  | "waiting"
  | "blocked"
  | "disabled"
  | "unknown";

export type AiProviderReadinessSnapshot = Readonly<{
  providerScope: "internal" | "external" | "all";
  status: AiProviderReadinessStatus;
  ok: boolean;
  retryable: boolean;
  checkedAt: string | null;
  nextCheckAt: string | null;
  endpoint: string;
  statusCode: number | null;
  code: string | null;
  message: string;
  reason: string | null;
  blockedUntil: string | null;
}>;
