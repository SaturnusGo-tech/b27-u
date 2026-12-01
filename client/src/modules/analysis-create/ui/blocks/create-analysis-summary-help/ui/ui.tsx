import {HelpMark, Text} from "@gravity-ui/uikit";

import {useApplicationI18n} from "@/shared/i18n";

/**
 * Рендерит UI-блок `Analysis Summary Help` в составе сценария запуска анализа.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function CreateAnalysisSummaryHelp() {
  const {t} = useApplicationI18n();
  const createCopy = t.analysisCreate;
  const modeCopy = t.analysisModes;
  const helpItems = [
    {
      title: modeCopy.requirementsReviewLabel,
      description: modeCopy.requirementsReviewDescription,
    },
    {
      title: modeCopy.requirementsReviewAndTestCasesLabel,
      description: modeCopy.requirementsReviewAndTestCasesDescription,
    },
    {
      title: modeCopy.testCasesOnlyLabel,
      description: modeCopy.testCasesOnlyDescription,
    },
  ];

  return (
    <HelpMark
      aria-label={createCopy.resultCompositionHelpAriaLabel}
      className="analysis-create-form__summary-help-mark"
      iconSize="s"
      popoverProps={{
        placement: "top-start",
        hasArrow: true,
        offset: 8,
      }}
    >
      <div className="analysis-create-form__summary-help-popover">
        <Text
          as="span"
          variant="body-2"
          className="analysis-create-form__summary-help-title"
        >
          {createCopy.resultCompositionHelpTitle}
        </Text>

        <div className="analysis-create-form__summary-help-list">
          {helpItems.map((item) => (
            <div
              key={item.title}
              className="analysis-create-form__summary-help-item"
            >
              <Text
                as="span"
                variant="body-1"
                className="analysis-create-form__summary-help-item-title"
              >
                {item.title}
              </Text>

              <Text
                as="span"
                variant="caption-2"
                color="secondary"
                className="analysis-create-form__summary-help-item-description"
              >
                {item.description}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </HelpMark>
  );
}
