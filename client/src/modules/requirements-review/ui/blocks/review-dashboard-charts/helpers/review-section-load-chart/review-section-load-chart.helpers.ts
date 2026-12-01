import type {
  ReviewFindingSectionDashboard,
  ReviewResponsibilityZone,
} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

import type {
  ReviewDashboardChartColors,
  ReviewSectionLoadSliceCustom,
} from "../../types/types";

/**
 * Формирует `Review Section Load Chart Data` для повторного использования внутри экрана review требований.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function createReviewSectionLoadChartData(
  zones: readonly ReviewResponsibilityZone[],
  onOpenSectionDetails: (section: ReviewFindingSectionDashboard) => void,
  chartColors: ReviewDashboardChartColors,
) {
  const sections = flattenSections(zones);
  const sectionsByKey = new Map(
    sections.map((section) => [section.key, section] as const),
  );

  return {
    colors: [...chartColors.sectionLoad],
    chart: {
      events: {
        click: ({point}: {point: unknown}) => {
          const section = resolveSectionFromPiePoint(point, sectionsByKey);

          if (section) {
            onOpenSectionDetails(section);
          }
        },
      },
    },
    legend: {
      enabled: true,
      position: "right" as const,
      align: "left" as const,
      verticalAlign: "center" as const,
      justifyContent: "start" as const,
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
          data: sections.map((section) => ({
            name: section.title,
            value: section.severity.total,
            custom: {
              sectionKey: section.key,
            } satisfies ReviewSectionLoadSliceCustom,
          })),
        },
      ],
    },
  };
}

function flattenSections(
  zones: readonly ReviewResponsibilityZone[],
): readonly ReviewFindingSectionDashboard[] {
  return zones.flatMap((zone) => zone.sections);
}

function resolveSectionFromPiePoint(
  point: unknown,
  sectionsByKey: ReadonlyMap<
    ReviewFindingSectionDashboard["key"],
    ReviewFindingSectionDashboard
  >,
): ReviewFindingSectionDashboard | null {
  if (!isRecord(point)) {
    return null;
  }

  const custom = point.custom;

  if (!isReviewSectionLoadSliceCustom(custom)) {
    return null;
  }

  return sectionsByKey.get(custom.sectionKey) ?? null;
}

function isReviewSectionLoadSliceCustom(
  value: unknown,
): value is ReviewSectionLoadSliceCustom {
  return isRecord(value) && typeof value.sectionKey === "string";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
