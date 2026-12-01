import type {ReviewResponsibilityZone} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

import {REVIEW_DASHBOARD_CHARTS_COPY} from "../../constants/constants";
import type {ReviewDashboardChartColors} from "../../types/types";

/**
 * Формирует `Review Zone Priority Share Chart Data` для повторного использования внутри экрана review требований.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function createReviewZonePriorityShareChartData(
  zone: ReviewResponsibilityZone,
  chartColors: ReviewDashboardChartColors,
) {
  const priorityCount = zone.severity.highPriority;
  const remainingCount = Math.max(
    zone.severity.total - zone.severity.highPriority,
    0,
  );

  return {
    colors: [...chartColors.zonePriorityShare],
    legend: {
      enabled: false,
    },
    tooltip: {
      valueFormat: {
        type: "number" as const,
        precision: 0,
      },
    },
    series: {
      data: [
        {
          type: "pie" as const,
          borderRadius: 4,
          borderWidth: 1,
          dataLabels: {
            enabled: false,
          },
          data: [
            {
              name: REVIEW_DASHBOARD_CHARTS_COPY.zonePriorityShareLabel,
              value: priorityCount,
            },
            {
              name: REVIEW_DASHBOARD_CHARTS_COPY.zoneRemainingShareLabel,
              value: remainingCount,
            },
          ],
        },
      ],
    },
  };
}

/**
 * Формирует `Review Zone Priority Share Legend Rows` для повторного использования внутри экрана review требований.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function createReviewZonePriorityShareLegendRows(
  zone: ReviewResponsibilityZone,
) {
  return [
    {
      key: "priority",
      label: REVIEW_DASHBOARD_CHARTS_COPY.zonePriorityShareLabel,
      value: zone.severity.highPriority,
    },
    {
      key: "remaining",
      label: REVIEW_DASHBOARD_CHARTS_COPY.zoneRemainingShareLabel,
      value: Math.max(
        zone.severity.total - zone.severity.highPriority,
        0,
      ),
    },
  ] as const;
}
