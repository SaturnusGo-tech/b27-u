import {resolveExecutorInitial} from "../helpers/helpers";
import type {AnalysisHistoryExecutorCellProps} from "../types/types";

export function AnalysisHistoryExecutorCell(
  props: AnalysisHistoryExecutorCellProps,
) {
  if (!props.executor.displayName) {
    return <span className="analysis-history-table__empty-value">—</span>;
  }

  return (
    <span className="analysis-history-table__executor">
      {props.executor.avatarUrl ? (
        <img
          alt=""
          className="analysis-history-table__executor-avatar"
          src={props.executor.avatarUrl}
        />
      ) : (
        <span className="analysis-history-table__executor-avatar analysis-history-table__executor-avatar--fallback">
          {resolveExecutorInitial(props.executor.displayName)}
        </span>
      )}

      <span
        className="analysis-history-table__executor-name"
        title={props.executor.displayName}
      >
        {props.executor.displayName}
      </span>
    </span>
  );
}
