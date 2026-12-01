import type {AnalysisHistoryItem} from "@/modules/analysis-history/domain";

export type AnalysisHistoryTableProps = Readonly<{
  items: readonly AnalysisHistoryItem[];
  onOpen: (item: AnalysisHistoryItem) => void;
}>;
