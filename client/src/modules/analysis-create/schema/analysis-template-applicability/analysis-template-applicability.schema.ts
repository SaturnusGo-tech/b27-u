import {z} from "zod";

import {ANALYSIS_TEMPLATE_CODES} from "@/shared/domain/analysis-template-code/analysis-template-code.types";

const issueSchema = z.object({
  code: z.string().min(1),
  message: z.string().min(1),
});

export const analysisTemplateApplicabilitySchema = z.object({
  status: z.enum(["ready", "warning", "blocked"]),
  template: z.object({
    code: z.enum(ANALYSIS_TEMPLATE_CODES),
    version: z.string().min(1),
  }),
  blockingIssues: z.array(issueSchema),
  warnings: z.array(issueSchema),
});
