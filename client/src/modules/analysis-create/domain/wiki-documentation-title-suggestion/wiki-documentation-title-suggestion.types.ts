import type {
  AnalysisLanguage,
  CreateAnalysisTrackerReference,
} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

export type SuggestWikiDocumentationTitleRequest = Readonly<{
  trackerReferences: readonly CreateAnalysisTrackerReference[];
  language: AnalysisLanguage;
}>;

export type WikiDocumentationTitleSuggestion = Readonly<{
  title: string;
  sourceTaskKey: string;
  sourceTaskTitle: string | null;
  source: "tracker" | "fallback";
}>;
