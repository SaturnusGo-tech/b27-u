import type {AnalysisResultArtifact} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import type {AnalysisPipelineDraft} from "@/modules/analysis-create/domain/analysis-pipeline-draft/analysis-pipeline-draft.types";
import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";
import type {AiModelSelection} from "@/shared/domain/model-selection/model-selection.types";

export type AnalysisSessionStatus =
  | "created"
  | "running"
  | "completed"
  | "completed_with_warnings"
  | "failed"
  | "cancelled";

export type AnalysisStage =
  | "session_created"
  | "request_validated"
  | "references_normalized"
  | "tracker_acquisition"
  | "documentation_acquisition"
  | "context_assembly"
  | "requirements_review"
  | "test_cases_generation"
  | "output_validation"
  | "persistence"
  | "finished";

export type AnalysisWarning = Readonly<{
  code: string;
  message: string;
  sourceId?: string;
}>;

export type AnalysisFailure = Readonly<{
  code: string;
  message: string;
}>;

export type AnalysisSessionTrackerReference = Readonly<{
  reference: string;
  includeChildTasks: boolean;
}>;

export type AnalysisSessionDocumentationBinding = Readonly<{
  documentationUrl: string;
  trackerReference: string;
}>;

export type AnalysisSessionTemplateSelection = Readonly<{
  code: AnalysisTemplateCode;
  version: string;
}>;

export type AnalysisSessionWikiDocumentationRequest = Readonly<{
  writeConsent: boolean;
  mode: "draft_only" | "create_page" | "update_existing";
  targetRootSlug: string | null;
  parentPageSlug: string | null;
  pageSlug: string | null;
  title: string | null;
}>;

export type AnalysisSessionRequest = Readonly<{
  displayName: string | null;
  trackerReferences: readonly AnalysisSessionTrackerReference[];
  documentationBindings: readonly AnalysisSessionDocumentationBinding[];
  mode: AnalysisMode;
  modelSelection: AiModelSelection;
  language: "ru" | "en";
  template: AnalysisSessionTemplateSelection;
  populateTrackerTask?: boolean;
  publishTestCasesToTms?: boolean;
  wikiDocumentation?: AnalysisSessionWikiDocumentationRequest;
  idempotencyKey: string | null;
}>;

export type AnalysisSession = Readonly<{
  sessionId: string;
  mode: AnalysisMode;
  status: AnalysisSessionStatus;
  stage: AnalysisStage;
  revision: number;
  idempotencyKey: string | null;
  request: AnalysisSessionRequest;
  sourceContext?: unknown | null;
  result: AnalysisResultArtifact | null;
  warnings: readonly AnalysisWarning[];
  error: AnalysisFailure | null;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
  workflow?: AnalysisPipelineDraft;
}>;
