import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";

export type AnalysisTemplateApplicabilityStatus =
  | "ready"
  | "warning"
  | "blocked";

export type AnalysisTemplateApplicabilityIssue = Readonly<{
  code: string;
  message: string;
}>;

export type AnalysisTemplateApplicabilityAssessment = Readonly<{
  status: AnalysisTemplateApplicabilityStatus;
  template: Readonly<{
    code: AnalysisTemplateCode;
    version: string;
  }>;
  blockingIssues: readonly AnalysisTemplateApplicabilityIssue[];
  warnings: readonly AnalysisTemplateApplicabilityIssue[];
}>;
