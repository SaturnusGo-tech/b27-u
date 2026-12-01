import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";

export const REQUIREMENTS_REVIEW_MODE_LABELS: Readonly<Record<AnalysisMode, string>> = {
  requirements_review: "Только review требований",
  requirements_review_and_test_cases: "Review требований + тест-кейсы",
  test_cases_only: "Только тест-кейсы",
};
