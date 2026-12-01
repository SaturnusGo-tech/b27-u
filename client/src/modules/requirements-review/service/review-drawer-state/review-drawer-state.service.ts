import type {
  RequirementsFinding,
} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import type {
  RequirementsReviewDrawerDetail,
  RequirementsReviewSectionSeverityFilter,
  RequirementsReviewZoneFindingTypeFilter,
  RequirementsReviewZoneFindingTypeFilterOption,
} from "@/modules/requirements-review/domain/review-drawer/review-drawer.types";
import type {ReviewFindingSectionDashboard} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

/**
 * Определяет `Visible Section Findings` для экрана review требований.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function resolveVisibleSectionFindings(
  drawerDetail: RequirementsReviewDrawerDetail | null,
  filter: RequirementsReviewSectionSeverityFilter,
): readonly RequirementsFinding[] {
  if (!drawerDetail || drawerDetail.kind !== "section") {
    return [];
  }

  if (filter === "all") {
    return drawerDetail.section.findings;
  }

  return drawerDetail.section.findings.filter(
    (finding) => finding.severity === filter,
  );
}

/**
 * Определяет `Visible Zone Sections` для экрана review требований.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function resolveVisibleZoneSections(
  drawerDetail: RequirementsReviewDrawerDetail | null,
  findingTypeFilter: RequirementsReviewZoneFindingTypeFilter,
  severityFilter: RequirementsReviewSectionSeverityFilter,
): readonly ReviewFindingSectionDashboard[] {
  if (!drawerDetail || drawerDetail.kind !== "zone") {
    return [];
  }

  const zoneSections =
    findingTypeFilter === "all"
      ? drawerDetail.zone.sections
      : drawerDetail.zone.sections.filter(
          (section) => section.key === findingTypeFilter,
        );

  if (severityFilter === "all") {
    return zoneSections;
  }

  return zoneSections
    .map((section) => ({
      ...section,
      findings: section.findings.filter(
        (finding) => finding.severity === severityFilter,
      ),
    }))
    .filter((section) => section.findings.length > 0);
}

/**
 * Определяет `Zone Finding Type Filter Options` для экрана review требований.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function resolveZoneFindingTypeFilterOptions(
  drawerDetail: RequirementsReviewDrawerDetail | null,
): readonly RequirementsReviewZoneFindingTypeFilterOption[] {
  if (!drawerDetail || drawerDetail.kind !== "zone") {
    return [];
  }

  return drawerDetail.zone.sections
    .filter((section) => section.findings.length > 0)
    .map((section) => ({
      value: section.key,
      content: section.title,
    }));
}

/**
 * Подсчитывает `Visible Zone Findings` для экрана review требований.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function countVisibleZoneFindings(
  sections: readonly ReviewFindingSectionDashboard[],
): number {
  return sections.reduce(
    (count, section) => count + section.findings.length,
    0,
  );
}

/**
 * Определяет `Severity Filter` для экрана review требований.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function resolveSeverityFilter(
  values: readonly string[],
): RequirementsReviewSectionSeverityFilter {
  const [value] = values;

  switch (value) {
    case "critical":
    case "high":
    case "medium":
    case "low":
      return value;
    default:
      return "all";
  }
}

/**
 * Определяет `Zone Finding Type Filter` для экрана review требований.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function resolveZoneFindingTypeFilter(
  values: readonly string[],
  drawerDetail: RequirementsReviewDrawerDetail | null,
): RequirementsReviewZoneFindingTypeFilter {
  const [value] = values;

  if (value === "all") {
    return "all";
  }

  if (!drawerDetail || drawerDetail.kind !== "zone") {
    return "all";
  }

  const availableSection = drawerDetail.zone.sections.find(
    (section) => section.key === value && section.findings.length > 0,
  );

  return availableSection?.key ?? "all";
}
