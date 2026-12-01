import type {GeneratedTestCase} from "@/modules/test-cases/domain/test-case/test-case.types";

export function resolvePriorityTheme(
  priority: GeneratedTestCase["priority"],
): "success" | "info" | "warning" | "danger" {
  switch (priority) {
    case "critical":
      return "danger";
    case "high":
      return "warning";
    case "medium":
      return "info";
    case "low":
      return "success";
    default:
      return "info";
  }
}
