import type {ReviewResponsibilityZone} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

import {REVIEW_DASHBOARD_CHARTS_COPY} from "../../constants/constants";
import type {ReviewDashboardChartColors} from "../../types/types";

/**
 * Формирует `Review Zone Severity Chart Data` для повторного использования внутри экрана review требований.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function createReviewZoneSeverityChartData(
  zones: readonly ReviewResponsibilityZone[],
  chartColors: ReviewDashboardChartColors,
) {
  return {
    colors: [
      chartColors.low,
      chartColors.medium,
      chartColors.high,
      chartColors.critical,
    ],
    legend: {
      enabled: false,
    },
    xAxis: {
      type: "category" as const,
      categories: zones.map((zone) => zone.chartLabel),
    },
    tooltip: {
      valueFormat: {
        type: "number" as const,
        precision: 0,
      },
    },
    series: {
      data: [
        createZoneSeveritySeries(
          REVIEW_DASHBOARD_CHARTS_COPY.lowSeriesLabel,
          zones,
          "low",
        ),
        createZoneSeveritySeries(
          REVIEW_DASHBOARD_CHARTS_COPY.mediumSeriesLabel,
          zones,
          "medium",
        ),
        createZoneSeveritySeries(
          REVIEW_DASHBOARD_CHARTS_COPY.highSeriesLabel,
          zones,
          "high",
        ),
        createZoneSeveritySeries(
          REVIEW_DASHBOARD_CHARTS_COPY.criticalSeriesLabel,
          zones,
          "critical",
        ),
      ],
    },
  };
}

function createZoneSeveritySeries(
  name: string,
  zones: readonly ReviewResponsibilityZone[],
  key: "low" | "medium" | "high" | "critical",
) {
  return {
    type: "bar-x" as const,
    name,
    data: zones.map((zone, index) => ({
      x: index,
      y: zone.severity[key],
    })),
  };
}
