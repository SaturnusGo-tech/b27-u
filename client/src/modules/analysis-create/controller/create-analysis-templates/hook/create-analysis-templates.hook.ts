import {useQuery} from "@tanstack/react-query";
import {useCallback, useEffect, useMemo, useState} from "react";

import type {AnalysisTemplateCatalogItem} from "@/modules/analysis-create/domain/analysis-template/analysis-template.types";
import {getAnalysisTemplates} from "@/modules/analysis-create/service/analysis-templates/analysis-templates.service";
import {
  findAnalysisTemplateByCode,
  findDefaultCompatibleAnalysisTemplate,
  isAnalysisTemplateCompatibleWithMode,
} from "@/modules/analysis-create/service/analysis-template-selection/analysis-template-selection.service";
import {resolveErrorMessage} from "@/shared/service/error-message/error-message.service";
import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";

import {CREATE_ANALYSIS_TEMPLATES_COPY} from "../constants/create-analysis-templates.constants";
import type {
  UseCreateAnalysisTemplatesInput,
  UseCreateAnalysisTemplatesResult,
} from "../types/create-analysis-templates.types";

const HIDDEN_CONTEXT_TEMPLATE_CODES = new Set<AnalysisTemplateCode>([
  "linked_scope_context_review",
]);

/**
 * Собирает состояние, запросы и обработчики для сценария запуска анализа.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function useCreateAnalysisTemplates(
  input: UseCreateAnalysisTemplatesInput,
): UseCreateAnalysisTemplatesResult {
  const {mode, notify} = input;
  const [selectedTemplateCode, setSelectedTemplateCode] =
    useState<AnalysisTemplateCode | null>(null);
  const [isTemplateCatalogDialogOpen, setIsTemplateCatalogDialogOpen] =
    useState(false);

  const templatesQuery = useQuery<readonly AnalysisTemplateCatalogItem[]>({
    queryKey: ["analysis-templates"],
    queryFn: getAnalysisTemplates,
  });

  const templates = useMemo(
    () =>
      (templatesQuery.data ?? []).filter(
        (template) => !HIDDEN_CONTEXT_TEMPLATE_CODES.has(template.code),
      ),
    [templatesQuery.data],
  );
  const selectedTemplate = useMemo(
    () => findAnalysisTemplateByCode(templates, selectedTemplateCode),
    [selectedTemplateCode, templates],
  );

  useEffect(() => {
    if (templates.length === 0) {
      return;
    }

    if (
      selectedTemplate &&
      isAnalysisTemplateCompatibleWithMode(selectedTemplate, mode)
    ) {
      return;
    }

    const fallbackTemplate = findDefaultCompatibleAnalysisTemplate(
      templates,
      mode,
    );

    if (!fallbackTemplate) {
      setSelectedTemplateCode(null);
      return;
    }

    if (
      selectedTemplateCode &&
      selectedTemplateCode !== fallbackTemplate.code
    ) {
      notify(
        "analysis-template-reset-after-mode-change",
        CREATE_ANALYSIS_TEMPLATES_COPY.incompatibleTemplateResetTitle,
        CREATE_ANALYSIS_TEMPLATES_COPY.incompatibleTemplateResetContent,
        "warning",
      );
    }

    setSelectedTemplateCode(fallbackTemplate.code);
  }, [
    mode,
    notify,
    selectedTemplate,
    selectedTemplateCode,
    templates,
  ]);

  const handleTemplateCatalogDialogOpen = useCallback(() => {
    setIsTemplateCatalogDialogOpen(true);
  }, []);

  const handleTemplateCatalogDialogClose = useCallback(() => {
    setIsTemplateCatalogDialogOpen(false);
  }, []);

  const handleTemplateSelect = useCallback(
    (code: AnalysisTemplateCode) => {
      const template = findAnalysisTemplateByCode(templates, code);

      if (
        !template ||
        !isAnalysisTemplateCompatibleWithMode(template, mode)
      ) {
        notify(
          `analysis-template-incompatible-${code}`,
          CREATE_ANALYSIS_TEMPLATES_COPY.incompatibleTemplateSelectionTitle,
          CREATE_ANALYSIS_TEMPLATES_COPY.incompatibleTemplateSelectionContent,
          "warning",
        );
        return;
      }

      setSelectedTemplateCode(code);
      setIsTemplateCatalogDialogOpen(false);
    },
    [mode, notify, templates],
  );

  const handleTemplatesRetry = useCallback(() => {
    void templatesQuery.refetch();
  }, [templatesQuery]);

  return {
    templates,
    selectedTemplate,
    selectedTemplateCode,
    isTemplatesLoading: templatesQuery.isLoading,
    templatesErrorMessage: templatesQuery.isError
      ? resolveErrorMessage(
          templatesQuery.error,
          CREATE_ANALYSIS_TEMPLATES_COPY.loadErrorFallback,
        )
      : null,
    isTemplateCatalogDialogOpen,
    onTemplateCatalogDialogOpen: handleTemplateCatalogDialogOpen,
    onTemplateCatalogDialogClose: handleTemplateCatalogDialogClose,
    onTemplateSelect: handleTemplateSelect,
    onTemplatesRetry: handleTemplatesRetry,
  };
}
