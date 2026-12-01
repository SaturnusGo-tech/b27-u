import type {
  AnalysisLanguage,
  CreateAnalysisWikiDocumentationRequest,
} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";

export type CreateAnalysisLaunchStepProps = Readonly<{
  mode: AnalysisMode;
  language: AnalysisLanguage;
  selectedTemplateTitle: string | null;
  trackerReferencesCount: number;
  documentationBindingsCount: number;
  populateTrackerTask: boolean;
  publishTestCasesToTms: boolean;
  wikiDocumentation: CreateAnalysisWikiDocumentationRequest;
  onOpenRequirementsConfiguration: () => void;
}>;
