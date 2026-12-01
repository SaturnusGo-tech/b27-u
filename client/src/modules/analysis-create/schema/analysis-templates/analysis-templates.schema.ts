import {z} from "zod";

import {ANALYSIS_TEMPLATE_CODES} from "@/shared/domain/analysis-template-code/analysis-template-code.types";

const analysisModeSchema = z.enum([
  "requirements_review",
  "requirements_review_and_test_cases",
  "test_cases_only",
]);

const analysisTemplateCodeSchema = z.enum(ANALYSIS_TEMPLATE_CODES);

export const analysisTemplatesSchema = z.array(
  z.object({
    code: analysisTemplateCodeSchema,
    version: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    isDefault: z.boolean(),
    supportedModes: z.array(analysisModeSchema).min(1),
  }),
);
