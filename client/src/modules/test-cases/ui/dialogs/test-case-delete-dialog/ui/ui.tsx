import {Alert, Dialog} from "@gravity-ui/uikit";

import type {TestCaseDeleteDialogProps} from "../types/types";

/**
 * Рендерит UI-блок `Test Case Delete Dialog` в составе модуля сгенерированных тест-кейсов.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function TestCaseDeleteDialog(props: TestCaseDeleteDialogProps) {
  return (
    <Dialog open={Boolean(props.testCase)} onClose={props.onClose} size="s" hasCloseButton>
      <Dialog.Header caption="Удалить тест-кейс?" />
      <Dialog.Body>
        <div className="test-case-delete-dialog__content">
          <p className="test-case-delete-dialog__message">
            {props.testCase ? `${props.testCase.id} — ${props.testCase.title}` : "Выбранный тест-кейс"} будет удалён из редактируемого набора.
          </p>
          {props.errorMessage ? <Alert theme="danger" view="outlined" title="Удаление не выполнено" message={props.errorMessage} /> : null}
        </div>
      </Dialog.Body>
      <Dialog.Footer
        onClickButtonCancel={props.onClose}
        onClickButtonApply={props.onConfirm}
        textButtonCancel="Отмена"
        textButtonApply="Удалить"
        loading={props.isDeleting}
      />
    </Dialog>
  );
}
