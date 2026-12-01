   import type {
    RequirementsFinding,
    RequirementsReviewArtifact,
  } from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
  import type {RequirementsReviewScopeSourceReference} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";
  import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
  
  import {
    REQUIREMENTS_REVIEW_MODE_LABELS,
    REVIEW_FINDING_SECTIONS,
    REVIEW_RESPONSIBILITY_ZONES,
  } from "@/modules/requirements-review/constants";
  import type {
    RequirementsReviewDashboard,
    ReviewFindingSectionDashboard,
    ReviewSeverityCounters,
    ReviewSourceReference,
  } from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";
  
  /**
   * Собирает `Requirements Review Dashboard` для экрана review требований.
   * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
   */
  export function buildRequirementsReviewDashboard(input: Readonly<{
    mode: AnalysisMode;
    generatedAt: string;
    sourceIndex: Readonly<{
      primarySourceIds: readonly string[];
      usedSourceIds: readonly string[];
    }>;
    sourceReferences: ReadonlyMap<
      string,
      RequirementsReviewScopeSourceReference
    >;
    review: RequirementsReviewArtifact;
  }>): RequirementsReviewDashboard {
    const sections = REVIEW_FINDING_SECTIONS.map((section) => ({
      ...section,
      findings: input.review[section.key],
      severity: countFindingSeverity(input.review[section.key]),
    }));
  
    const sectionsByKey = new Map(
      sections.map((section) => [section.key, section] as const),
    );
  
    const zones = REVIEW_RESPONSIBILITY_ZONES.map((zone) => {
      const zoneSections = zone.sectionKeys.map((sectionKey) => {
        const section = sectionsByKey.get(sectionKey);
  
        if (!section) {
          throw new Error(`Review section is not configured: ${sectionKey}`);
        }
  
        return section;
      });
  
      const severity = mergeSeverityCounters(
        zoneSections.map((section) => section.severity),
      );
  
      return {
        key: zone.key,
        eyebrow: zone.eyebrow,
        chartLabel: zone.chartLabel,
        title: zone.title,
        description: zone.description,
        sections: zoneSections,
        severity,
        highPriorityShare: calculateHighPriorityShare(severity),
      };
    });
  
    const overallSeverity = mergeSeverityCounters(
      sections.map((section) => section.severity),
    );
  
    return {
      modeLabel: REQUIREMENTS_REVIEW_MODE_LABELS[input.mode],
      generatedAtLabel: formatGeneratedAt(input.generatedAt),
      taskSummary: input.review.taskSummary,
      taskSummaryPage: input.review.taskSummaryPage,
      executiveSummary: input.review.executiveSummary,
      totals: {
        findingsCount: overallSeverity.total,
        criticalFindingsCount: overallSeverity.critical,
        highPriorityFindingsCount: overallSeverity.highPriority,
        questionsCount: input.review.questions.length,
      },
      severity: overallSeverity,
      sources: {
        primarySourcesCount: input.sourceIndex.primarySourceIds.length,
        usedSourcesCount: input.sourceIndex.usedSourceIds.length,
        primarySources: resolveDashboardSourceReferences(
          input.sourceIndex.primarySourceIds,
          input.sourceReferences,
        ),
        usedSources: resolveDashboardSourceReferences(
          input.sourceIndex.usedSourceIds,
          input.sourceReferences,
        ),
      },
      zones,
      questions: input.review.questions,
    };
  }
  
  function resolveDashboardSourceReferences(
    sourceIds: readonly string[],
    sourceReferences: ReadonlyMap<
      string,
      RequirementsReviewScopeSourceReference
    >,
  ): readonly ReviewSourceReference[] {
    const references = new Map<string, ReviewSourceReference>();
  
    for (const sourceId of sourceIds) {
      if (references.has(sourceId)) {
        continue;
      }
  
      const sourceReference = sourceReferences.get(sourceId);
  
      references.set(
        sourceId,
        sourceReference
          ? {
              sourceId: sourceReference.sourceId,
              label: sourceReference.label,
              href: sourceReference.href,
              sourceKind: sourceReference.sourceKind,
            }
          : {
              sourceId,
              label: sourceId,
              href: null,
              sourceKind: "generic",
            },
      );
    }
  
    return [...references.values()];
  }
  
  function countFindingSeverity(
    findings: readonly RequirementsFinding[],
  ): ReviewSeverityCounters {
    return findings.reduce<ReviewSeverityCounters>(
      (accumulator, finding) => {
        const nextCount = accumulator[finding.severity] + 1;
        const nextHighPriority =
          finding.severity === "high" || finding.severity === "critical"
            ? accumulator.highPriority + 1
            : accumulator.highPriority;
  
        return {
          ...accumulator,
          [finding.severity]: nextCount,
          total: accumulator.total + 1,
          highPriority: nextHighPriority,
        };
      },
      createEmptySeverityCounters(),
    );
  }
  
  function mergeSeverityCounters(
    counters: readonly ReviewSeverityCounters[],
  ): ReviewSeverityCounters {
    return counters.reduce<ReviewSeverityCounters>(
      (accumulator, current) => ({
        low: accumulator.low + current.low,
        medium: accumulator.medium + current.medium,
        high: accumulator.high + current.high,
        critical: accumulator.critical + current.critical,
        total: accumulator.total + current.total,
        highPriority: accumulator.highPriority + current.highPriority,
      }),
      createEmptySeverityCounters(),
    );
  }
  
  function calculateHighPriorityShare(severity: ReviewSeverityCounters): number {
    if (severity.total === 0) {
      return 0;
    }
  
    return Math.round((severity.highPriority / severity.total) * 100);
  }
  
  function createEmptySeverityCounters(): ReviewSeverityCounters {
    return {
      low: 0,
      medium: 0,
      high: 0,
      critical: 0,
      total: 0,
      highPriority: 0,
    };
  }
  
  function formatGeneratedAt(generatedAt: string): string {
    const date = new Date(generatedAt);
  
    if (Number.isNaN(date.getTime())) {
      return "Дата генерации недоступна";
    }
  
    return new Intl.DateTimeFormat("ru-RU", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  }
