   import type {
    RequirementsEvidenceSourceKind,
    RequirementsFinding,
    RequirementsQuestion,
    RequirementsReviewArtifact,
    RequirementsTaskSummaryPage,
    RequirementsTaskSummary,
  } from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
  
  export type ReviewFindingSectionKey = Exclude<
    keyof RequirementsReviewArtifact,
    "taskSummary" | "taskSummaryPage" | "executiveSummary" | "questions"
  >;
  
  export type ReviewResponsibilityZoneKey =
    | "specification"
    | "delivery"
    | "testability";
  
  export type ReviewSeverityCounters = Readonly<{
    low: number;
    medium: number;
    high: number;
    critical: number;
    total: number;
    highPriority: number;
  }>;
  
  export type ReviewFindingSectionDefinition = Readonly<{
    key: ReviewFindingSectionKey;
    title: string;
    emptyMessage: string;
  }>;
  
  export type ReviewResponsibilityZoneDefinition = Readonly<{
    key: ReviewResponsibilityZoneKey;
    eyebrow: string;
    chartLabel: string;
    title: string;
    description: string;
    sectionKeys: readonly ReviewFindingSectionKey[];
  }>;
  
  export type ReviewFindingSectionDashboard = ReviewFindingSectionDefinition &
    Readonly<{
      findings: readonly RequirementsFinding[];
      severity: ReviewSeverityCounters;
    }>;
  
  export type ReviewResponsibilityZone = Omit<
    ReviewResponsibilityZoneDefinition,
    "sectionKeys"
  > &
    Readonly<{
      sections: readonly ReviewFindingSectionDashboard[];
      severity: ReviewSeverityCounters;
      highPriorityShare: number;
    }>;
  
  export type ReviewDashboardTotals = Readonly<{
    findingsCount: number;
    criticalFindingsCount: number;
    highPriorityFindingsCount: number;
    questionsCount: number;
  }>;
  
  export type ReviewSourceReference = Readonly<{
    sourceId: string;
    label: string;
    href: string | null;
    sourceKind: RequirementsEvidenceSourceKind;
  }>;
  
  export type ReviewSourceSummary = Readonly<{
    primarySourcesCount: number;
    usedSourcesCount: number;
    primarySources: readonly ReviewSourceReference[];
    usedSources: readonly ReviewSourceReference[];
  }>;
  
  export type RequirementsReviewDashboard = Readonly<{
    modeLabel: string;
    generatedAtLabel: string;
    taskSummary: RequirementsTaskSummary;
    taskSummaryPage: RequirementsTaskSummaryPage | null;
    executiveSummary: string;
    totals: ReviewDashboardTotals;
    severity: ReviewSeverityCounters;
    sources: ReviewSourceSummary;
    zones: readonly ReviewResponsibilityZone[];
    questions: readonly RequirementsQuestion[];
  }>;
