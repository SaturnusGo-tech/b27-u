import {z} from "zod";

const activeAnalysisJobSchema = z.object({
  jobId: z.string().uuid(),
  sessionId: z.string().uuid(),
  jobStatus: z.enum(["queued", "running"]),
  sessionStatus: z.enum(["created", "running"]),
  stage: z.enum([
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
  ]),
  mode: z.enum([
    "requirements_review",
    "requirements_review_and_test_cases",
    "test_cases_only",
  ]),
  taskTitle: z.string().min(1),
  runAfter: z.string().datetime(),
  lockedAt: z.string().datetime().nullable(),
  heartbeatAt: z.string().datetime().nullable(),
  attempts: z.number().int().nonnegative(),
  maxAttempts: z.number().int().positive(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const activeAnalysisJobsSummarySchema = z.object({
  running: z.array(activeAnalysisJobSchema),
  queued: z.array(activeAnalysisJobSchema),
});
