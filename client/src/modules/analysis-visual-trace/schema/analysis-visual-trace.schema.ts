import {z} from "zod";

export const analysisVisualTraceSnapshotSchema = z.object({
  enabled: z.boolean(),
  available: z.boolean(),
  sessionId: z.string().uuid(),
  state: z.enum([
    "disabled",
    "idle",
    "starting",
    "running",
    "finishing",
    "stopped",
    "error",
  ]),
  running: z.boolean(),
  sequence: z.number().int().nonnegative(),
  currentUrl: z.string().nullable(),
  currentTitle: z.string().nullable(),
  currentAction: z.string().nullable(),
  currentTaskKey: z.string().nullable(),
  frameVersion: z.number().int().nonnegative(),
  frameUpdatedAt: z.string().datetime().nullable(),
  frameUrl: z.string().nullable(),
  errorCode: z.string().nullable(),
  errorMessage: z.string().nullable(),
  updatedAt: z.string().datetime(),
});

export const analysisVisualTraceStreamTokenSchema = z.object({
  sessionId: z.string().uuid(),
  streamPath: z.string().min(1),
  expiresAt: z.string().datetime(),
});
