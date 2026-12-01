import type {AnalysisScopeProgressItem} from "@/modules/analysis-session/domain/analysis-scope-progress/analysis-scope-progress.types";

export type AnalysisSessionHeaderProps = Readonly<{
  sessionId: string;
  primaryScope: AnalysisScopeProgressItem | null;
  canOpenReview: boolean;
  canOpenCases: boolean;
  onOpenReview: () => void;
  onOpenCases: () => void;
}>;
