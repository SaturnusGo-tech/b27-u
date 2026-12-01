import {z} from "zod";
import {workspaceUrlSchema} from "@/shared/schema/workspace-url";

export const documentationSourceKindSchema = z.enum([
  "tms",
  "wiki",
  "tracker",
  "generic",
]);

export const documentationSourceInspectionResponseSchema = z.object({
  sources: z.array(
    z.object({
      documentationUrl: workspaceUrlSchema,
      sourceKind: documentationSourceKindSchema,
    }),
  ),
});
