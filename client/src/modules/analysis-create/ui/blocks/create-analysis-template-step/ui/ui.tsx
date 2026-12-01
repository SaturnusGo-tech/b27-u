import {MagicWand} from "@gravity-ui/icons";
import {Button, Icon, Text} from "@gravity-ui/uikit";

import {useApplicationI18n} from "@/shared/i18n";

import type {CreateAnalysisTemplateStepProps} from "../types/types";

/**
 * Рендерит UI-блок `Analysis Template Step` в составе сценария запуска анализа.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function CreateAnalysisTemplateStep(
  props: CreateAnalysisTemplateStepProps,
) {
  const {t} = useApplicationI18n();
  const copy = t.analysisCreate;

  return (
    <section className="analysis-create-form__workflow-step analysis-create-form__workflow-step--last">
      <div className="analysis-create-form__step-rail">
        <span
          aria-hidden="true"
          className="analysis-create-form__step-marker analysis-create-form__step-marker--template"
        >
          <Icon
            data={MagicWand}
            size={18}
            className="analysis-create-form__step-icon"
          />
        </span>
      </div>

      <div className="analysis-create-form__step-content">
        <div className="analysis-create-form__step-heading analysis-create-form__template-heading">
          <div className="analysis-create-form__template-heading-row">
            <Text as="h2" variant="subheader-2">
              {copy.templateStepTitle}
            </Text>

            <Button
              view="flat"
              size="s"
              aria-label={copy.templateOpenCatalogAriaLabel}
              className="analysis-create-form__template-open-button"
              onClick={props.onOpenTemplateCatalog}
            >
              <span
                aria-hidden="true"
                className="analysis-create-form__template-open-icon"
              />
            </Button>
          </div>

          <Text as="p" variant="body-1" color="secondary">
            {copy.templateStepDescription}
          </Text>
        </div>

        {props.selectedTemplate ? (
          <div className="analysis-create-form__template-card">
            <div className="analysis-create-form__template-card-header">
              <Text
                as="span"
                variant="body-2"
                className="analysis-create-form__template-card-title"
              >
                {props.selectedTemplate.title}
              </Text>

              <Text
                as="span"
                variant="caption-2"
                color="secondary"
                className="analysis-create-form__template-card-status"
              >
                {copy.templateSelectedLabel}
              </Text>
            </div>

            <Text
              as="p"
              variant="body-1"
              color="secondary"
              className="analysis-create-form__template-card-description"
            >
              {props.selectedTemplate.description}
            </Text>
          </div>
        ) : null}
      </div>
    </section>
  );
}
