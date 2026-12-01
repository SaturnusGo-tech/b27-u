import {useEffect, useState} from "react";

import {CREATE_ANALYSIS_FORM_SLOT_IDS} from "../constants/create-analysis-form.constants";
import type {CreateAnalysisFormPortalRoots} from "../types/create-analysis-form.types";

/**
 * Собирает состояние, запросы и обработчики для сценария запуска анализа.
 * Инкапсулирует состояние и побочные эффекты, чтобы визуальный слой оставался декларативным.
 */
export function useCreateAnalysisFormPortalRoots(): CreateAnalysisFormPortalRoots {
  const [requirementsPanelRoot, setRequirementsPanelRoot] =
    useState<HTMLElement | null>(null);
  const [languagePanelRoot, setLanguagePanelRoot] =
    useState<HTMLElement | null>(null);
  const [submitSlotRoot, setSubmitSlotRoot] =
    useState<HTMLElement | null>(null);

  useEffect(() => {
    const syncPortalRoots = () => {
      const nextRequirementsPanelRoot = document.getElementById(
        CREATE_ANALYSIS_FORM_SLOT_IDS.requirementsPanel,
      );
      const nextLanguagePanelRoot = document.getElementById(
        CREATE_ANALYSIS_FORM_SLOT_IDS.languagePanel,
      );
      const nextSubmitSlotRoot = document.getElementById(
        CREATE_ANALYSIS_FORM_SLOT_IDS.submitButton,
      );

      setRequirementsPanelRoot((current) =>
        current === nextRequirementsPanelRoot
          ? current
          : nextRequirementsPanelRoot,
      );
      setLanguagePanelRoot((current) =>
        current === nextLanguagePanelRoot ? current : nextLanguagePanelRoot,
      );
      setSubmitSlotRoot((current) =>
        current === nextSubmitSlotRoot ? current : nextSubmitSlotRoot,
      );
    };

    syncPortalRoots();

    const observer = new MutationObserver(syncPortalRoots);

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return {
    requirementsPanelRoot,
    languagePanelRoot,
    submitSlotRoot,
  };
}
