import {Dialog, Switch, Text} from "@gravity-ui/uikit";

import {CREATE_ANALYSIS_FORM_COPY} from "@/modules/analysis-create/ui/create-analysis-form";

import type {CreateAnalysisTrackerTraversalDialogProps} from "../types/types";

/**
 * Рендерит UI-блок `Analysis Tracker Traversal Dialog` в составе сценария запуска анализа.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function CreateAnalysisTrackerTraversalDialog(
  props: CreateAnalysisTrackerTraversalDialogProps,
) {
  const hint = props.includeChildTasks
    ? CREATE_ANALYSIS_FORM_COPY.trackerTraversalDialogEnabledHint
    : CREATE_ANALYSIS_FORM_COPY.trackerTraversalDialogDisabledHint;

  return (
    <Dialog
      open={props.open}
      onClose={props.onClose}
      size="m"
      hasCloseButton
      className="analysis-create-form__tracker-traversal-dialog-shell"
      modalClassName="analysis-create-form__tracker-traversal-dialog-modal"
    >
      <Dialog.Header
        caption={CREATE_ANALYSIS_FORM_COPY.trackerTraversalDialogTitle}
      />

      <Dialog.Body>
        <div className="analysis-create-form__tracker-traversal-dialog">
          <Text
            as="p"
            variant="body-1"
            color="secondary"
            className="analysis-create-form__tracker-traversal-dialog-description"
          >
            {CREATE_ANALYSIS_FORM_COPY.trackerTraversalDialogDescription}
          </Text>

          <div className="analysis-create-form__tracker-traversal-choice">
            <div className="analysis-create-form__tracker-traversal-choice-copy">
              <Text as="span" variant="subheader-2">
                {CREATE_ANALYSIS_FORM_COPY.trackerTraversalDialogSwitchTitle}
              </Text>

              <Text as="span" variant="body-1" color="secondary">
                {
                  CREATE_ANALYSIS_FORM_COPY
                    .trackerTraversalDialogSwitchDescription
                }
              </Text>
            </div>

            <Switch
              size="l"
              checked={props.includeChildTasks}
              onUpdate={props.onIncludeChildTasksChange}
            />
          </div>

          <div className="analysis-create-form__tracker-traversal-dialog-state">
            <span
              aria-hidden="true"
              className={
                props.includeChildTasks
                  ? "analysis-create-form__tracker-traversal-dialog-state-dot analysis-create-form__tracker-traversal-dialog-state-dot--active"
                  : "analysis-create-form__tracker-traversal-dialog-state-dot"
              }
            />

            <Text
              as="p"
              variant="caption-2"
              color="secondary"
              className="analysis-create-form__tracker-traversal-dialog-hint"
            >
              {hint}
            </Text>
          </div>
        </div>
      </Dialog.Body>

      <Dialog.Footer
        onClickButtonCancel={props.onClose}
        onClickButtonApply={props.onConfirm}
        textButtonCancel={
          CREATE_ANALYSIS_FORM_COPY.trackerTraversalDialogCancelButton
        }
        textButtonApply={
          CREATE_ANALYSIS_FORM_COPY.trackerTraversalDialogApplyButton
        }
      />
    </Dialog>
  );
}
