import {Alert, Button, Dialog, Loader, Text} from "@gravity-ui/uikit";
import {useCallback, useEffect, useMemo, useState} from "react";

import type {AnalysisTemplateCatalogItem} from "@/modules/analysis-create/domain/analysis-template/analysis-template.types";
import {isAnalysisTemplateCompatibleWithMode} from "@/modules/analysis-create/service/analysis-template-selection/analysis-template-selection.service";
import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";

import {CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY} from "../constants/constants";
import type {CreateAnalysisTemplateCatalogDialogProps} from "../types/types";

/**
 * Рендерит UI-блок `Analysis Template Catalog Dialog` в составе сценария запуска анализа.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function CreateAnalysisTemplateCatalogDialog(
  props: CreateAnalysisTemplateCatalogDialogProps,
) {
  const initialPreviewTemplateCode = useMemo(
    () => resolveInitialPreviewTemplateCode(props),
    [props],
  );

  const [previewTemplateCode, setPreviewTemplateCode] =
    useState<AnalysisTemplateCode | null>(initialPreviewTemplateCode);

  useEffect(() => {
    if (!props.open) {
      return;
    }

    setPreviewTemplateCode(initialPreviewTemplateCode);
  }, [initialPreviewTemplateCode, props.open]);

  const previewTemplate = useMemo(
    () =>
      props.templates.find(
        (template) => template.code === previewTemplateCode,
      ) ?? null,
    [previewTemplateCode, props.templates],
  );

  const isPreviewCompatible = previewTemplate
    ? isAnalysisTemplateCompatibleWithMode(previewTemplate, props.mode)
    : false;

  const isPreviewCurrent =
    previewTemplate?.code === props.selectedTemplateCode;

  const handleApply = useCallback(() => {
    if (!previewTemplate || !isPreviewCompatible) {
      return;
    }

    props.onSelect(previewTemplate.code);
  }, [isPreviewCompatible, previewTemplate, props]);

  return (
    <Dialog
      open={props.open}
      onClose={props.onClose}
      size="l"
      hasCloseButton
      className="analysis-create-form__template-picker-dialog-shell"
      modalClassName="analysis-create-form__template-picker-dialog-modal"
    >
      <Dialog.Header caption={CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY.title} />

      <Dialog.Body>
        <div className="analysis-create-form__template-picker">
          {props.errorMessage ? (
            <div className="analysis-create-form__template-picker-feedback">
              <Alert
                theme="danger"
                view="outlined"
                message={props.errorMessage}
              />

              <Button view="outlined" size="m" onClick={props.onRetry}>
                {CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY.retryButton}
              </Button>
            </div>
          ) : null}

          {props.isLoading ? (
            <div
              aria-label={
                CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY.loadingLabel
              }
              className="analysis-create-form__template-picker-loading"
              role="status"
            >
              <Loader size="m" />
            </div>
          ) : null}

          {!props.isLoading &&
          !props.errorMessage &&
          props.templates.length === 0 ? (
            <Alert
              theme="info"
              view="outlined"
              title={CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY.emptyTitle}
              message={
                CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY.emptyDescription
              }
            />
          ) : null}

          {!props.isLoading && props.templates.length > 0 ? (
            <div className="analysis-create-form__template-picker-surface">
              <div className="analysis-create-form__template-picker-list">
                {props.templates.map((template) => {
                  const isPreviewed = template.code === previewTemplateCode;
                  const isCurrent =
                    template.code === props.selectedTemplateCode;

                  return (
                    <button
                      key={`${template.code}-${template.version}`}
                      type="button"
                      aria-pressed={isPreviewed}
                      className={resolveTemplateListItemClassName(
                        isPreviewed,
                      )}
                      onClick={() => setPreviewTemplateCode(template.code)}
                    >
                      <span className="analysis-create-form__template-picker-list-item-copy">
                        <Text
                          as="span"
                          variant="body-2"
                          className="analysis-create-form__template-picker-list-item-title"
                        >
                          {template.title}
                        </Text>

                        <span className="analysis-create-form__template-picker-list-item-meta">
                          {template.isDefault ? (
                            <Text as="span" variant="caption-2" color="secondary">
                              {
                                CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY.defaultLabel
                              }
                            </Text>
                          ) : null}

                          {isCurrent ? (
                            <Text as="span" variant="caption-2" color="secondary">
                              {
                                CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY.currentLabel
                              }
                            </Text>
                          ) : null}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className="analysis-create-form__template-picker-list-item-indicator"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="analysis-create-form__template-picker-preview">
                {previewTemplate ? (
                  <>
                    <div className="analysis-create-form__template-picker-preview-header">
                      <Text
                        as="h3"
                        variant="subheader-2"
                        className="analysis-create-form__template-picker-preview-title"
                      >
                        {previewTemplate.title}
                      </Text>

                      {isPreviewCurrent ? (
                        <Text
                          as="span"
                          variant="caption-2"
                          color="secondary"
                          className="analysis-create-form__template-picker-preview-current"
                        >
                          {
                            CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY.currentLabel
                          }
                        </Text>
                      ) : null}
                    </div>

                    <Text
                      as="p"
                      variant="body-1"
                      color="secondary"
                      className="analysis-create-form__template-picker-preview-description"
                    >
                      {previewTemplate.description}
                    </Text>

                    <div className="analysis-create-form__template-picker-preview-state">
                      <span
                        aria-hidden="true"
                        className={
                          isPreviewCompatible
                            ? "analysis-create-form__template-picker-preview-dot analysis-create-form__template-picker-preview-dot--available"
                            : "analysis-create-form__template-picker-preview-dot"
                        }
                      />

                      <Text as="span" variant="caption-2" color="secondary">
                        {isPreviewCompatible
                          ? CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY.compatibleLabel
                          : CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY.incompatibleLabel}
                      </Text>
                    </div>

                    <div className="analysis-create-form__template-picker-actions">
                      <Button view="flat" size="l" onClick={props.onClose}>
                        {CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY.cancelButton}
                      </Button>

                      <Button
                        view="action"
                        size="l"
                        disabled={!isPreviewCompatible}
                        onClick={handleApply}
                      >
                        {CREATE_ANALYSIS_TEMPLATE_CATALOG_DIALOG_COPY.applyButton}
                      </Button>
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </Dialog.Body>
    </Dialog>
  );
}

function resolveInitialPreviewTemplateCode(
  props: CreateAnalysisTemplateCatalogDialogProps,
): AnalysisTemplateCode | null {
  if (
    props.selectedTemplateCode &&
    props.templates.some(
      (template) => template.code === props.selectedTemplateCode,
    )
  ) {
    return props.selectedTemplateCode;
  }

  const compatibleTemplate =
    props.templates.find((template) =>
      isAnalysisTemplateCompatibleWithMode(template, props.mode),
    ) ?? null;

  return compatibleTemplate?.code ?? props.templates[0]?.code ?? null;
}

function resolveTemplateListItemClassName(isPreviewed: boolean): string {
  return isPreviewed
    ? "analysis-create-form__template-picker-list-item analysis-create-form__template-picker-list-item--active"
    : "analysis-create-form__template-picker-list-item";
}
