import {DropdownMenu, Label, Table} from "@gravity-ui/uikit";
import type {TableColumnConfig} from "@gravity-ui/uikit";
import {useMemo} from "react";

import {
  getPriorityLabel,
  getTypeLabel,
} from "@/modules/test-cases/constants/test-case-options/test-case-options.constants";
import type {GeneratedTestCase} from "@/modules/test-cases/domain/test-case/test-case.types";
import {resolvePriorityTheme} from "../helpers/helpers";
import type {TestCasesTableProps} from "../types/types";
import "@/modules/test-cases/styles/test-cases-table/test-cases-table.css";

/**
 * Рендерит UI-блок `Test Cases Table` в составе модуля сгенерированных тест-кейсов.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function TestCasesTable(props: TestCasesTableProps) {
  const columns = useMemo<TableColumnConfig<GeneratedTestCase>[]>(
    () => [
      {
        id: "priority",
        name: "Приоритет",
        width: 132,
        template: (item) => (
          <Label
            size="xs"
            theme={resolvePriorityTheme(item.priority)}
            className="test-cases-table__priority-label"
          >
            {getPriorityLabel(item.priority)}
          </Label>
        ),
      },
      {
        id: "id",
        name: "ID",
        width: 112,
        template: (item) => (
          <span className="test-cases-table__id">{item.id}</span>
        ),
      },
      {
        id: "testType",
        name: "Тип",
        width: 178,
        template: (item) => (
          <span
            className="test-cases-table__type"
            title={getTypeLabel(item.testType)}
          >
            {getTypeLabel(item.testType)}
          </span>
        ),
      },
      {
        id: "title",
        name: "Тест-кейс",
        primary: true,
        template: (item) => (
          <div className="test-cases-table__scenario">
            <span className="test-cases-table__title" title={item.title}>
              {item.title}
            </span>
            <span
              className="test-cases-table__objective"
              title={item.objective}
            >
              {item.objective}
            </span>
          </div>
        ),
      },
      {
        id: "preconditions",
        name: "Условия",
        width: 94,
        align: "center",
        template: (item) => (
          <span className="test-cases-table__count">
            {item.preconditions.length}
          </span>
        ),
      },
      {
        id: "steps",
        name: "Шаги",
        width: 78,
        align: "center",
        template: (item) => (
          <span className="test-cases-table__count">{item.steps.length}</span>
        ),
      },
      {
        id: "sourceIds",
        name: "Источники",
        width: 108,
        align: "center",
        template: (item) => (
          <span className="test-cases-table__count">
            {item.sourceIds.length}
          </span>
        ),
      },
      {
        id: "actions",
        name: "",
        width: 52,
        align: "center",
        template: (item) => (
          <div
            className="test-cases-table__actions"
            onClick={(event) => event.stopPropagation()}
          >
            <DropdownMenu
              size="m"
              items={[
                {action: () => props.onEdit(item), text: "Редактировать"},
                {
                  action: () => props.onDelete(item),
                  text: "Удалить",
                  theme: "danger",
                },
              ]}
            />
          </div>
        ),
      },
    ],
    [props.onDelete, props.onEdit],
  );

  return (
    <Table
      className="test-cases-table"
      data={[...props.cases]}
      columns={columns}
      getRowId={(item) => item.id}
      getRowDescriptor={(item) => ({id: item.id, interactive: true})}
      getRowClassNames={(item) =>
        item.id === props.selectedCaseId
          ? ["test-cases-table__row--selected"]
          : []
      }
      onRowClick={(item) => props.onEdit(item)}
      emptyMessage={props.emptyMessage}
      verticalAlign="top"
      edgePadding
      width="max"
    />
  );
}

