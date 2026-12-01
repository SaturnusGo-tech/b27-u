import {z} from "zod";

const collisionSchema = z.object({
  type: z.enum([
    "exact_active_duplicate",
    "exact_completed_duplicate",
    "same_root_active_overlap",
    "same_root_completed_overlap",
  ]),
  existingSessionId: z.string().uuid(),
  existingStatus: z.enum([
    "created",
    "running",
    "completed",
    "completed_with_warnings",
    "failed",
    "cancelled",
  ]),
  existingStage: z.enum([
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
  existingCreatedAt: z.string().datetime(),
  existingCompletedAt: z.string().datetime().nullable(),
});

const scopeSchema = z.object({
  scopeId: z.string().min(1),
  trackerKey: z.string().min(1),
  trackerReference: z.string().min(1),
  includeChildTasks: z.boolean(),
  fingerprint: z.string().min(1),
  previousRunsCount: z.number().int().nonnegative().default(0),
  suggestedVersion: z.number().int().positive().default(1),
  suggestedDisplayName: z.string().min(1),
  collisions: z.array(collisionSchema),
});

export const analysisSessionPreflightSchema = z.object({
  status: z.enum(["ready", "warning", "blocked"]),
  suggestedVersion: z.number().int().positive().default(1),
  suggestedDisplayName: z.string().min(1),
  scopes: z.array(scopeSchema),
  blockedScopeIds: z.array(z.string().min(1)),
  allowedScopeIds: z.array(z.string().min(1)),
});
