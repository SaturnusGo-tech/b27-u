import type {
  AnalysisLanguage,
  CreateAnalysisTaskScopeMode,
} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

export type CreateAnalysisLanguagePanelProps = Readonly<{
  language: AnalysisLanguage;
  taskScopeMode: CreateAnalysisTaskScopeMode;
  onLanguageChange: (value: AnalysisLanguage) => void;
  onTaskScopeModeChange: (value: CreateAnalysisTaskScopeMode) => void;
}>;
