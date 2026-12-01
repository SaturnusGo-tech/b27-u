import type {AnalysisHistoryDashboardScreenProps} from "@/modules/analysis-history/ui/blocks/analysis-history-dashboard-screen";

export type UseAnalysisHistoryScreenControllerResult = Readonly<{
  isLoading: boolean;
  errorMessage: string | null;
  contentProps: AnalysisHistoryDashboardScreenProps | null;
  onRetry: () => void;
}>;
