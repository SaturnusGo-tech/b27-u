import {Button, Dialog, Text} from "@gravity-ui/uikit";

import {CREATE_ANALYSIS_TEMPLATE_APPLICABILITY_DIALOG_COPY} from "../constants/constants";
import type {CreateAnalysisTemplateApplicabilityDialogProps} from "../types/types";

/**
 * Рендерит UI-блок `Analysis Template Applicability Dialog` в составе сценария запуска анализа.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function CreateAnalysisTemplateApplicabilityDialog(
  props: CreateAnalysisTemplateApplicabilityDialogProps,
) {
  const isWarning = props.status === "warning";
  const title = isWarning
    ? CREATE_ANALYSIS_TEMPLATE_APPLICABILITY_DIALOG_COPY.warningTitle
    : CREATE_ANALYSIS_TEMPLATE_APPLICABILITY_DIALOG_COPY.blockedTitle;
  const description = isWarning
    ? CREATE_ANALYSIS_TEMPLATE_APPLICABILITY_DIALOG_COPY.warningDescription
    : CREATE_ANALYSIS_TEMPLATE_APPLICABILITY_DIALOG_COPY.blockedDescription;

  return (
    <Dialog
      open={props.open}
      onClose={props.onClose}
      size="m"
      hasCloseButton
      className="analysis-create-form__template-applicability-dialog-shell"
      modalClassName="analysis-create-form__template-applicability-dialog-modal"
    >
      <Dialog.Header caption={title} />

      <Dialog.Body>
        <div className="analysis-create-form__template-applicability-dialog">
          <Text
            as="p"
            variant="body-1"
            color="secondary"
            className="analysis-create-form__template-applicability-description"
          >
            {description}
          </Text>

          <ul className="analysis-create-form__template-applicability-list">
            {props.messages.map((message) => (
              <li
                key={message}
                className="analysis-create-form__template-applicability-item"
              >
                <Text as="span" variant="body-1">
                  {message}
                </Text>
              </li>
            ))}
          </ul>

          <div className="analysis-create-form__template-applicability-actions">
            <Button view="flat" size="l" onClick={props.onClose}>
              {CREATE_ANALYSIS_TEMPLATE_APPLICABILITY_DIALOG_COPY.backButton}
            </Button>

            {isWarning ? (
              <Button view="action" size="l" onClick={props.onWarningConfirm}>
                {
                  CREATE_ANALYSIS_TEMPLATE_APPLICABILITY_DIALOG_COPY
                    .continueButton
                }
              </Button>
            ) : null}
          </div>
        </div>
      </Dialog.Body>
    </Dialog>
  );
}
