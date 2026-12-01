import {useCallback, useEffect, useMemo, useState} from "react";

import {
  AI_EXTERNAL_MODEL_OPTIONS,
  AI_INTERNAL_AUTO_MODEL_ID,
  AI_INTERNAL_MODEL_OPTIONS,
} from "@/modules/analysis-create/constants";
import {
  readStoredAiModelSelection,
  selectAiModelMode,
  writeStoredAiModelSelection,
} from "@/modules/analysis-create/service";
import type {AiModelOption} from "@/modules/analysis-create/constants/ai-model-selection/ai-model-selection.constants";
import type {AiModelExecutionMode} from "@/shared/domain/model-selection/model-selection.types";
import {useApplicationI18n} from "@/shared/i18n";

import type {UseCreateAnalysisModelSelectionResult} from "../types/create-analysis-model-selection.types";

/**
 * Управляет выбором AI-контура для запуска анализа.
 * Хук хранит только безопасные настройки mode/modelId и отдаёт UI готовые callbacks.
 */
export function useCreateAnalysisModelSelection(): UseCreateAnalysisModelSelectionResult {
  const {t} = useApplicationI18n();
  const copy = t.modelSelector;
  const [selection, setSelection] = useState(readStoredAiModelSelection);

  useEffect(() => {
    writeStoredAiModelSelection(selection);
  }, [selection]);

  const handleModeSelect = useCallback((mode: AiModelExecutionMode) => {
    setSelection((current) => selectAiModelMode(current, mode));
  }, []);

  const handleInternalModelSelect = useCallback((_modelId: string) => {
    setSelection({mode: "internal", modelId: AI_INTERNAL_AUTO_MODEL_ID});
  }, []);

  return useMemo(
    () => ({
      selection,
      activeLabel:
        selection.mode === "external"
          ? copy.externalAgentLabel
          : copy.internalAgentLabel,
      internalOptions: localizeInternalOptions(copy),
      externalOptions: localizeExternalOptions(copy),
      onModeSelect: handleModeSelect,
      onInternalModelSelect: handleInternalModelSelect,
    }),
    [copy, handleInternalModelSelect, handleModeSelect, selection],
  );
}

function localizeInternalOptions(
  copy: ReturnType<typeof useApplicationI18n>["t"]["modelSelector"],
): readonly AiModelOption[] {
  return AI_INTERNAL_MODEL_OPTIONS.map((option) => ({
    ...option,
    label: copy.internalAgentLabel,
    description: copy.internalModeDescription,
  }));
}

function localizeExternalOptions(
  copy: ReturnType<typeof useApplicationI18n>["t"]["modelSelector"],
): readonly AiModelOption[] {
  return AI_EXTERNAL_MODEL_OPTIONS.map((option) => ({
    ...option,
    label: copy.externalAgentLabel,
    description: copy.externalModelDescription,
  }));
}
