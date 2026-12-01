import type {ReviewSeverity} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";

export const REVIEW_SEVERITY_LABELS: Readonly<Record<ReviewSeverity, string>> = {
  low: "Низкий",
  medium: "Средний",
  high: "Высокий",
  critical: "Критичный",
};

export const REVIEW_SEVERITY_THEMES: Readonly<
  Record<ReviewSeverity, "utility" | "info" | "warning" | "danger">
> = {
  low: "utility",
  medium: "info",
  high: "warning",
  critical: "danger",
};

export const REVIEW_SECTION_SEVERITY_FILTER_OPTIONS = [
  {
    value: "all",
    content: "Все приоритеты",
  },
  {
    value: "critical",
    content: "Критичные",
  },
  {
    value: "high",
    content: "Высокие",
  },
  {
    value: "medium",
    content: "Средние",
  },
  {
    value: "low",
    content: "Низкие",
  },
] as const;