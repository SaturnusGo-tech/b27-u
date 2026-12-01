import type {AnalysisHistoryExecutor} from "@/modules/analysis-history/domain";

export type AnalysisHistoryExecutorCellProps = Readonly<{
  executor: AnalysisHistoryExecutor;
}>;
