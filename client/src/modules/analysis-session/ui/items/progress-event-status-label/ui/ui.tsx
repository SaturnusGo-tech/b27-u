import {Label} from "@gravity-ui/uikit";

import {
  ANALYSIS_PROGRESS_EVENT_STATUS_LABELS,
  ANALYSIS_PROGRESS_EVENT_STATUS_THEME,
} from "@/modules/analysis-session/constants";

import type {ProgressEventStatusLabelProps} from "../types/types";

/**
 * Рендерит UI-блок `Progress Event Status Label` в составе экрана хода анализа и live-прогресса.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ProgressEventStatusLabel(props: ProgressEventStatusLabelProps) {
  return (
    <Label theme={ANALYSIS_PROGRESS_EVENT_STATUS_THEME[props.status]}>
      {ANALYSIS_PROGRESS_EVENT_STATUS_LABELS[props.status]}
    </Label>
  );
}
