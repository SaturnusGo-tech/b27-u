import type {AnalysisHistoryItem} from "@/modules/analysis-history/domain";
import {getTmsDestinationUrl} from "@/shared/config/tms-test-cases-url/tms-test-cases-url";

/**
 * Формирует `Analysis History Entry Path` для экрана истории анализов.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function createAnalysisHistoryEntryPath(item: AnalysisHistoryItem): string {
  if (item.status === "created" || item.status === "running") {
    return `/?sessionId=${encodeURIComponent(item.sessionId)}`;
  }

  if (item.hasRequirementsReview) {
    return `/analysis/${item.sessionId}/review`;
  }

  if (item.hasTestCases) {
    return getTmsDestinationUrl(item.sessionId, item.tmsTestPlanUrl);
  }

  return `/?sessionId=${encodeURIComponent(item.sessionId)}`;
}
