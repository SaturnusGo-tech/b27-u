import type {ReviewSeverityCounters} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

import {REVIEW_DASHBOARD_CHARTS_COPY} from "../../constants/constants";

/**
 * Формирует `Severity Legend Rows` для повторного использования внутри экрана review требований.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function createSeverityLegendRows(severity: ReviewSeverityCounters) {
  return [
    {
      key: "critical",
      label: REVIEW_DASHBOARD_CHARTS_COPY.criticalSeriesLabel,
      value: severity.critical,
    },
    {
      key: "high",
      label: REVIEW_DASHBOARD_CHARTS_COPY.highSeriesLabel,
      value: severity.high,
    },
    {
      key: "medium",
      label: REVIEW_DASHBOARD_CHARTS_COPY.mediumSeriesLabel,
      value: severity.medium,
    },
    {
      key: "low",
      label: REVIEW_DASHBOARD_CHARTS_COPY.lowSeriesLabel,
      value: severity.low,
    },
  ] as const;
}
