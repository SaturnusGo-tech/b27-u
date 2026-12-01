export const ANALYSIS_TEMPLATE_CODES = [
  "standard_product_review",
  "requirements_completeness_review",
  "test_coverage_design",
  "business_rules_state_review",
  "linked_scope_context_review",
] as const;

export type AnalysisTemplateCode = (typeof ANALYSIS_TEMPLATE_CODES)[number];
