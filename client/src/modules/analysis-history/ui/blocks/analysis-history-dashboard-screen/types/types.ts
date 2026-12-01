import type {AnalysisHistoryItem} from "@/modules/analysis-history/domain";

export type AnalysisHistoryDashboardScreenProps = Readonly<{
  items: readonly AnalysisHistoryItem[];
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onOpenEntry: (item: AnalysisHistoryItem) => void;
  onLoadMore: () => void;
}>;
