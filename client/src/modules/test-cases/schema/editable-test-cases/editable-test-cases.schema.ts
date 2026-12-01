import {z} from "zod";

import {generatedTestCaseSchema} from "@/modules/test-cases/schema/test-case/test-case.schema";

export const editableTestCasesSnapshotSchema = z.object({
  sessionId: z.string().uuid(),
  revision: z.number().int().positive(),
  cases: z.array(generatedTestCaseSchema),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
