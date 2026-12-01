import {Table} from "@gravity-ui/uikit";
import type {TableColumnConfig} from "@gravity-ui/uikit";
import {useMemo} from "react";

import {ANALYSIS_HISTORY_STATUS_LABELS} from "@/modules/analysis-history/constants";
import type {AnalysisHistoryItem} from "@/modules/analysis-history/domain";
import {formatAnalysisHistoryDateLabel} from "@/modules/analysis-history/service";
import {formatAnalysisAgentModeShortLabel} from "@/shared/service/agent-mode/agent-mode.service";

import {AnalysisHistoryExecutorCell} from "@/modules/analysis-history/ui/items/analysis-history-executor-cell";
import type {AnalysisHistoryTableProps} from "../types/types";

/**
 * Рендерит UI-блок `Analysis History Table` в составе экрана истории анализов.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function AnalysisHistoryTable(props: AnalysisHistoryTableProps) {
  const columns = useMemo<TableColumnConfig<AnalysisHistoryItem>[]>(
    () => [
      {
        id: "historyKey",
        name: "Ключ",
        width: 168,
        template: (item) => (
          <span className="analysis-history-table__key">{item.historyKey}</span>
        ),
      },
      {
        id: "taskTitle",
        name: "Задача",
        primary: true,
        template: (item) => (
          <span className="analysis-history-table__task-cell">
            <span
              className="analysis-history-table__agent-mode"
              title={item.agentMode.label}
            >
              {formatAnalysisAgentModeShortLabel(item.agentMode)}
            </span>

            <span className="analysis-history-table__task" title={item.taskTitle}>
              {item.taskTitle}
            </span>
          </span>
        ),
      },
      {
        id: "status",
        name: "Статус",
        width: 218,
        template: (item) => (
          <span
            className={`analysis-history-table__status analysis-history-table__status--${item.status}`}
          >
            <span className="analysis-history-table__status-marker" aria-hidden="true" />
            {ANALYSIS_HISTORY_STATUS_LABELS[item.status]}
          </span>
        ),
      },
      {
        id: "executor",
        name: "Исполнитель",
        width: 224,
        template: (item) => <AnalysisHistoryExecutorCell executor={item.executor} />,
      },
      {
        id: "startedAt",
        name: "Дата начала",
        width: 184,
        template: (item) => (
          <span className="analysis-history-table__date">
            {formatAnalysisHistoryDateLabel(item.startedAt)}
          </span>
        ),
      },
      {
        id: "completedAt",
        name: "Дата завершения",
        width: 196,
        template: (item) => (
          <span className="analysis-history-table__date">
            {item.completedAt
              ? formatAnalysisHistoryDateLabel(item.completedAt)
              : "—"}
          </span>
        ),
      },
      {
        id: "displayName",
        name: "Версия",
        width: 96,
        template: (item) => (
          <span className="analysis-history-table__version" title={item.displayName}>
            {item.displayName}
          </span>
        ),
      },
    ],
    [],
  );

  return (
    <Table
      className="analysis-history-table"
      data={[...props.items]}
      columns={columns}
      getRowId={(item) => item.sessionId}
      getRowDescriptor={(item) => ({id: item.sessionId, interactive: true})}
      onRowClick={props.onOpen}
      verticalAlign="middle"
      edgePadding
      width="max"
    />
  );
}
