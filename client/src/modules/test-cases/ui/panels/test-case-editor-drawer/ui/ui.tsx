import {Xmark} from "@gravity-ui/icons";
import {Alert, Button, Drawer, Icon, Popup, Text} from "@gravity-ui/uikit";
import {useEffect, useState} from "react";

import {removeStepAt, resolveEditorStatusLabel} from "../helpers/helpers";
import type {
  StepRemovalPopupState,
  TestCaseEditorDrawerProps,
} from "../types/types";
import "@/modules/test-cases/styles/test-case-editor-drawer/test-case-editor-drawer.css";
import {TestCaseGeneralFields} from "@/modules/test-cases/ui/items/test-case-general-fields";
import {TestCasePreconditionsFields} from "@/modules/test-cases/ui/items/test-case-preconditions-fields";
import {TestCaseStepsFields} from "@/modules/test-cases/ui/items/test-case-steps-fields";


/**
 * Рендерит UI-блок `Test Case Editor Drawer` в составе модуля сгенерированных тест-кейсов.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function TestCaseEditorDrawer(props: TestCaseEditorDrawerProps) {
  const [stepRemovalPopup, setStepRemovalPopup] =
    useState<StepRemovalPopupState | null>(null);

  useEffect(() => {
    setStepRemovalPopup(null);
  }, [props.draft?.id]);

  if (!props.draft) {
    return (
      <Drawer
        open={false}
        placement="right"
        size={760}
        contentOverflow="auto"
        onOpenChange={() => undefined}
      />
    );
  }

  const draft = props.draft;
  const validationMessage = Object.values(props.errors)
    .filter(Boolean)
    .join(" ");

  const saveDisabled =
    props.status === "idle" ||
    props.status === "success" ||
    props.status === "saving";

  const title = draft.title || draft.id;

  const closeStepRemovalPopup = (): void => {
    setStepRemovalPopup(null);
  };

  const confirmStepRemoval = (): void => {
    if (!stepRemovalPopup) {
      return;
    }

    props.onChange({
      ...draft,
      steps: removeStepAt(draft.steps, stepRemovalPopup.stepIndex),
    });

    closeStepRemovalPopup();
  };

  return (
    <Drawer
      open
      placement="right"
      size={760}
      contentOverflow="auto"
      onOpenChange={(open) => {
        if (!open) {
          closeStepRemovalPopup();
          props.onClose();
        }
      }}
    >
      <div className="test-case-editor-drawer">
        <header className="test-case-editor-drawer__header">
          <div className="test-case-editor-drawer__header-copy">
            <div className="test-case-editor-drawer__meta">
              <Text
                as="span"
                variant="body-1"
                color="secondary"
                className="test-case-editor-drawer__eyebrow"
              >
                Редактирование тест-кейса
              </Text>

              <span
                className="test-case-editor-drawer__meta-divider"
                aria-hidden="true"
              />

              <span className="test-case-editor-drawer__id">
                ID {draft.id}
              </span>

              <span
                className={`test-case-editor-drawer__state test-case-editor-drawer__state--${props.status}`}
              >
                {resolveEditorStatusLabel(props.status)}
              </span>
            </div>

            <Text
              as="h2"
              variant="subheader-2"
              className="test-case-editor-drawer__title"
              title={title}
            >
              {title}
            </Text>
          </div>

          <Button
            view="flat"
            size="l"
            aria-label="Закрыть редактор тест-кейса"
            onClick={props.onClose}
          >
            <Icon data={Xmark} size={18} />
          </Button>
        </header>

        <div className="test-case-editor-drawer__body">
          {props.errorMessage ? (
            <Alert
              theme="danger"
              view="outlined"
              title="Сохранение не выполнено"
              message={props.errorMessage}
            />
          ) : null}

          {validationMessage ? (
            <Alert
              theme="warning"
              view="outlined"
              title="Проверьте поля"
              message={validationMessage}
            />
          ) : null}

          <TestCaseGeneralFields
            draft={draft}
            sourceReferences={props.sourceReferences}
            errors={props.errors}
            onChange={props.onChange}
          />

          <TestCasePreconditionsFields
            draft={draft}
            error={props.errors.preconditions}
            onChange={props.onChange}
          />

          <TestCaseStepsFields
            draft={draft}
            error={props.errors.steps}
            onChange={props.onChange}
            onRequestStepRemoval={(stepIndex, anchorElement) =>
              setStepRemovalPopup({
                stepIndex,
                anchorElement,
              })
            }
          />
        </div>

        <footer className="test-case-editor-drawer__footer">
          <div className="test-case-editor-drawer__footer-actions">
            <Button
              view="flat"
              size="l"
              disabled={props.status === "saving"}
              onClick={props.onClose}
            >
              Отмена
            </Button>

            <Button
              view="action"
              size="l"
              loading={props.status === "saving"}
              disabled={saveDisabled}
              className="test-case-editor-drawer__save-action"
              onClick={props.onSave}
            >
              Сохранить
            </Button>
          </div>
        </footer>

        <Popup
          open={stepRemovalPopup !== null}
          anchorElement={stepRemovalPopup?.anchorElement ?? null}
          placement={["left", "top", "bottom"]}
          strategy="fixed"
          hasArrow
          className="test-case-editor-drawer__remove-step-popup"
          role="dialog"
          returnFocus
        >
          <div className="test-case-editor-drawer__remove-step-popup-content">
            <div className="test-case-editor-drawer__remove-step-popup-copy">
              <Text
                as="strong"
                variant="subheader-1"
                className="test-case-editor-drawer__remove-step-popup-title"
              >
                Удалить шаг?
              </Text>

              <Text
                as="p"
                variant="body-1"
                color="secondary"
                className="test-case-editor-drawer__remove-step-popup-description"
              >
                Шаг будет убран из тест-кейса. После удаления вернуть его можно
                только вручную.
              </Text>
            </div>

            <div className="test-case-editor-drawer__remove-step-popup-actions">
              <Button
                view="flat"
                size="m"
                onClick={closeStepRemovalPopup}
              >
                Отмена
              </Button>

              <Button
                view="action"
                size="m"
                className="test-case-editor-drawer__remove-step-confirm"
                onClick={confirmStepRemoval}
              >
                Удалить
              </Button>
            </div>
          </div>
        </Popup>
      </div>
    </Drawer>
  );
}
