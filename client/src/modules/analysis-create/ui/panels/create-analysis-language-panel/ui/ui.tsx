import {Text} from "@gravity-ui/uikit";

import {ANALYSIS_LANGUAGE_OPTIONS} from "@/modules/analysis-create/constants";
import type {CreateAnalysisTaskScopeMode} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

import {CREATE_ANALYSIS_LANGUAGE_PANEL_COPY} from "../constants/constants";
import {resolveAnalysisLanguage} from "../helpers/helpers";
import type {CreateAnalysisLanguagePanelProps} from "../types/types";

const TASK_SCOPE_MODE_OPTIONS: readonly {
  value: CreateAnalysisTaskScopeMode;
  content: string;
}[] = [
  {
    value: "auto",
    content: CREATE_ANALYSIS_LANGUAGE_PANEL_COPY.taskScopeAutoLabel,
  },
  {
    value: "single_task",
    content: CREATE_ANALYSIS_LANGUAGE_PANEL_COPY.taskScopeSingleTaskLabel,
  },
];

/**
 * Рендерит UI-блок `Analysis Language Panel` в составе сценария запуска анализа.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function CreateAnalysisLanguagePanel(
  props: CreateAnalysisLanguagePanelProps,
) {
  return (
    <div className="analysis-create-form__drawer-panel">
      <header className="analysis-create-form__drawer-panel-header">
        <Text as="span" variant="subheader-2">
          {CREATE_ANALYSIS_LANGUAGE_PANEL_COPY.title}
        </Text>
      </header>

      <div className="analysis-create-form__drawer-panel-content">
        <div className="analysis-create-form__language-panel-stack">
          <div className="analysis-create-form__language-panel-row">
            <Text
              as="span"
              variant="body-2"
              className="analysis-create-form__language-panel-label"
            >
              {CREATE_ANALYSIS_LANGUAGE_PANEL_COPY.languageLabel}
            </Text>

            <div
              className="analysis-create-form__language-segment"
              role="radiogroup"
              aria-label={CREATE_ANALYSIS_LANGUAGE_PANEL_COPY.languageLabel}
            >
              {ANALYSIS_LANGUAGE_OPTIONS.map((option) => {
                const isSelected = props.language === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={
                      isSelected
                        ? "analysis-create-form__language-segment-item analysis-create-form__language-segment-item--selected"
                        : "analysis-create-form__language-segment-item"
                    }
                    onClick={() => {
                      const language = resolveAnalysisLanguage(option.value);

                      if (language) {
                        props.onLanguageChange(language);
                      }
                    }}
                  >
                    {option.content}
                  </button>
                );
              })}
            </div>
          </div>

          <section className="analysis-create-form__task-scope-section">
            <div className="analysis-create-form__task-scope-copy">
              <Text
                as="span"
                variant="body-2"
                className="analysis-create-form__task-scope-title"
              >
                {CREATE_ANALYSIS_LANGUAGE_PANEL_COPY.taskScopeTitle}
              </Text>

              <Text
                as="p"
                variant="caption-2"
                color="secondary"
                className="analysis-create-form__task-scope-description"
              >
                {CREATE_ANALYSIS_LANGUAGE_PANEL_COPY.taskScopeDescription}
              </Text>
            </div>

            <div
              className="analysis-create-form__language-segment analysis-create-form__task-scope-segment"
              role="radiogroup"
              aria-label={CREATE_ANALYSIS_LANGUAGE_PANEL_COPY.taskScopeAriaLabel}
            >
              {TASK_SCOPE_MODE_OPTIONS.map((option) => {
                const isSelected = props.taskScopeMode === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={
                      isSelected
                        ? "analysis-create-form__language-segment-item analysis-create-form__task-scope-segment-item analysis-create-form__language-segment-item--selected"
                        : "analysis-create-form__language-segment-item analysis-create-form__task-scope-segment-item"
                    }
                    onClick={() => {
                      props.onTaskScopeModeChange(option.value);
                    }}
                  >
                    {option.content}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
