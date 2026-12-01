// client/src/modules/analysis-create/ui/items/create-analysis-submit-button/ui/ui.tsx

import {PlayFill} from "@gravity-ui/icons";
import {Button, Icon} from "@gravity-ui/uikit";

import type {CreateAnalysisSubmitButtonProps} from "../types/types";

/**
 * Рендерит UI-блок `Analysis Submit Button` в составе сценария запуска анализа.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function CreateAnalysisSubmitButton(
  props: CreateAnalysisSubmitButtonProps,
) {
  return (
    <Button
      view="normal"
      size="m"
      className="analysis-create-form__header-submit-button"
      onClick={props.onSubmit}
    >
      <span className="analysis-create-form__header-submit-content">
        <span>Запуск</span>

        <Icon
          data={PlayFill}
          size={14}
          className="analysis-create-form__header-submit-icon"
        />
      </span>
    </Button>
  );
}
