import {z} from "zod";

import type {ProgressPayloadValue} from "@/modules/analysis-session/domain/progress-event/progress-event.types";

const progressPayloadValueSchema: z.ZodType<ProgressPayloadValue> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.null(),
    z.array(progressPayloadValueSchema),
    z.record(progressPayloadValueSchema),
  ]),
);

export const progressEventSchema = z.object({
  sessionId: z.string().uuid(),
  sequence: z.number().int().nonnegative(),
  timestamp: z.string().datetime(),
  eventType: z.enum([
    "session_created",
    "stage_started",
    "stage_completed",
    "analysis_scope_planned",
    "analysis_scope_started",
    "analysis_scope_completed",
    "agent_run_started",
    "agent_step_started",
    "agent_step_completed",
    "agent_step_failed",
    "agent_run_completed",
    "agent_run_failed",
    "source_read_started",
    "source_read_completed",
    "source_read_failed",
    "warning",
    "analysis_completed",
    "session_completed",
    "session_failed",
    "session_cancelled",
  ]),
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
  status: z.enum(["info", "started", "completed", "warning", "failed", "cancelled"]),
  message: z.string().min(1),
  payload: z.record(progressPayloadValueSchema).nullable(),
});
