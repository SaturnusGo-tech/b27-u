import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {GeneratedTestCase} from "@/modules/test-cases/domain/test-case/test-case.types";

export type ReviewSeverity = "low" | "medium" | "high" | "critical";

export type ReviewAnalyticsFocusPriority = ReviewSeverity;

export type RequirementsEvidenceSourceKind =
  | "tms"
  | "wiki"
  | "tracker"
  | "generic";

export type RequirementsEvidenceKind =
  | "documentation_text"
  | "tracker_title"
  | "tracker_description"
  | "tracker_comment"
  | "tracker_history_signal"
  | "visual_observation";

export type RequirementsEvidenceReference = Readonly<{
  evidenceId: string;
  sourceId: string;
  sourceKind: RequirementsEvidenceSourceKind;
  evidenceKind: RequirementsEvidenceKind;
  label: string;
  quote: string;
  href: string | null;
  deepLinkUrl: string | null;
}>;

export type RequirementsFinding = Readonly<{
  id: string;
  title: string;
  description: string;
  impact?: string;
  action?: string;
  severity: ReviewSeverity;
  sourceIds: readonly string[];
  evidenceRefs: readonly RequirementsEvidenceReference[];
}>;

export type RequirementsQuestion = Readonly<{
  id: string;
  question: string;
  rationale: string;
  sourceIds: readonly string[];
  evidenceRefs: readonly RequirementsEvidenceReference[];
}>;

export type RequirementsTaskSummary = Readonly<{
  title: string;
  goal: string;
  scope: readonly string[];
  actors: readonly string[];
  systems: readonly string[];
  qaFocus: readonly string[];
  coverage: string;
}>;

export type RequirementsTaskSummaryPageStatus =
  | "not_requested"
  | "skipped"
  | "blocked_by_policy"
  | "created"
  | "updated"
  | "failed"
  | "conflict";

export type RequirementsTaskSummaryPage = Readonly<{
  status: RequirementsTaskSummaryPageStatus;
  requested: boolean;
  title: string | null;
  rootSlug: string | null;
  pageSlug: string | null;
  url: string | null;
  errorCode: string | null;
  safeMessage: string | null;
  completedAt: string;
}>;

export type RequirementsReviewArtifact = Readonly<{
  taskSummary: RequirementsTaskSummary;
  taskSummaryPage: RequirementsTaskSummaryPage | null;
  executiveSummary: string;
  risks: readonly RequirementsFinding[];
  ambiguities: readonly RequirementsFinding[];
  contradictions: readonly RequirementsFinding[];
  gaps: readonly RequirementsFinding[];
  dependencies: readonly RequirementsFinding[];
  nonTestableAreas: readonly RequirementsFinding[];
  criticalChecks: readonly RequirementsFinding[];
  questions: readonly RequirementsQuestion[];
}>;


export type ReviewAnalyticsFocusEvidence = Readonly<{
  sourceId: string;
  label: string;
  quote?: string;
  url?: string | null;
}>;

export type ReviewAnalyticsFocusFieldLabels = Readonly<{
  summary: string;
  nextAction: string;
  owner: string;
  decisionQuestion: string;
  qaFocus: string;
  pmAnalystFocus: string;
  businessImpact: string;
  unlocks: string;
  sourceIssues: string;
  preventedFailure: string;
  evidence: string;
}>;

export type ReviewAnalyticsFocusItem = Readonly<{
  id: string;
  title: string;
  priority: ReviewAnalyticsFocusPriority;
  priorityLabel: string;
  riskZones: readonly string[];
  summary: string;
  nextAction: string;
  owner: string;
  decisionQuestion?: string;
  qaFocus: string;
  pmAnalystFocus: string;
  businessImpact: string;
  preventedFailure: string;
  unlocks: readonly string[];
  sourceIssueIds: readonly string[];
  sourceIssueTitles: readonly string[];
  evidence: readonly ReviewAnalyticsFocusEvidence[];
}>;

export type ReviewAnalyticsFocusGroup = Readonly<{
  id: string;
  title: string;
  subtitle: string;
  items: readonly ReviewAnalyticsFocusItem[];
}>;

export type ReviewAnalyticsFocus = Readonly<{
  title: string;
  subtitle: string;
  fieldLabels: ReviewAnalyticsFocusFieldLabels;
  groups: readonly ReviewAnalyticsFocusGroup[];
}>;

export type AnalysisSourceIndex = Readonly<{
  primarySourceIds: readonly string[];
  usedSourceIds: readonly string[];
}>;

export type AnalysisDocumentationSourceReference = Readonly<{
  sourceId: string;
  sourceType:
    | "epic"
    | "issue"
    | "comment"
    | "wiki"
    | "test_case"
    | "external_doc";
  title: string;
  href: string | null;
  summary: string;
}>;

export type AnalysisDocumentationArtifact = Readonly<{
  draft: Readonly<{
    format: "markdown";
    title: string;
    body: string;
    sourceReferences: readonly AnalysisDocumentationSourceReference[];
    generatedAt: string;
  }>;
  wikiPublication: Readonly<{
    status:
      | "not_requested"
      | "skipped"
      | "blocked_by_policy"
      | "created"
      | "updated"
      | "failed"
      | "conflict";
    mode: "draft_only" | "create_page" | "update_existing";
    requested: boolean;
    pageSlug: string | null;
    url: string | null;
    errorCode: string | null;
    safeMessage: string | null;
    completedAt: string;
  }>;
}>;

export type TmsPlanPublicationReceipt = Readonly<{
  status: "created" | "skipped" | "failed";
  requested: boolean;
  testSuiteId: string | null;
  testPlanId: string | null;
  testPlanUrl: string | null;
  iterationId: string | null;
  linkedTrackerTasksCount: number;
  executionStatus: "not_requested" | "created" | "failed";
  suiteTitle: string | null;
  planTitle: string | null;
  suiteExpression: string | null;
  errorCode: string | null;
  safeMessage: string | null;
  completedAt: string;
}>;

export type TmsPublicationReceipt = Readonly<{
  status: "created" | "skipped" | "failed";
  requested: boolean;
  projectId: string;
  workspace: string | null;
  testCasesPath: string;
  externalBatchId: string | null;
  createdCount: number;
  createdTestCaseIds: readonly string[];
  planPublication: TmsPlanPublicationReceipt | null;
  errorCode: string | null;
  safeMessage: string | null;
  publishedAt: string;
}>;

export type AnalysisScopeResultArtifact = Readonly<{
  scopeId: string;
  scopeIndex: number;
  scopesTotal: number;
  trackerKey: string;
  trackerReference: string;
  trackerTitle: string | null;
  documentationCount: number;
  sourceIndex: AnalysisSourceIndex;
  requirementsReview: RequirementsReviewArtifact | null;
  topIssuesRequirementsReview: RequirementsReviewArtifact | null;
  reviewAnalyticsFocus: ReviewAnalyticsFocus | null;
  testCases: Readonly<{cases: readonly GeneratedTestCase[]}> | null;
  documentation: AnalysisDocumentationArtifact | null;
  tmsPublication: TmsPublicationReceipt | null;
  generatedAt: string;
}>;

export type AnalysisResultArtifact = Readonly<{
  mode: AnalysisMode;
  sourceIndex: AnalysisSourceIndex;
  scopes: readonly AnalysisScopeResultArtifact[];
  requirementsReview: RequirementsReviewArtifact | null;
  topIssuesRequirementsReview: RequirementsReviewArtifact | null;
  reviewAnalyticsFocus: ReviewAnalyticsFocus | null;
  testCases: Readonly<{cases: readonly GeneratedTestCase[]}> | null;
  documentation: AnalysisDocumentationArtifact | null;
  tmsPublication: TmsPublicationReceipt | null;
  generatedAt: string;
}>;
