import {
  AI_EXTERNAL_AUTO_MODEL_ID,
  AI_EXTERNAL_AGENT_OPTION,
  AI_INTERNAL_AGENT_OPTION,
  AI_INTERNAL_AUTO_MODEL_ID,
  DEFAULT_AI_MODEL_SELECTION,
} from "@/modules/analysis-create/constants";
import type {AiModelOption} from "@/modules/analysis-create/constants/ai-model-selection/ai-model-selection.constants";
import type {
  AiModelExecutionMode,
  AiModelSelection,
} from "@/shared/domain/model-selection/model-selection.types";

/**
 * Нормализует выбор AI-модели на клиенте перед сохранением и отправкой на backend.
 * Сервис не обращается к API и не принимает UI-решений: только проверяет локальный контракт.
 */
export function normalizeAiModelSelection(
  selection: Partial<AiModelSelection> | null | undefined,
): AiModelSelection {
  const mode = isAiModelExecutionMode(selection?.mode)
    ? selection.mode
    : DEFAULT_AI_MODEL_SELECTION.mode;

  if (mode === "internal") {
    return {mode, modelId: AI_INTERNAL_AUTO_MODEL_ID};
  }

  return {mode, modelId: AI_EXTERNAL_AUTO_MODEL_ID};
}

export function selectAiModelMode(
  current: AiModelSelection,
  mode: AiModelExecutionMode,
): AiModelSelection {
  if (current.mode === mode) {
    return current;
  }

  return normalizeAiModelSelection({
    mode,
    modelId:
      mode === "internal"
        ? AI_INTERNAL_AUTO_MODEL_ID
        : AI_EXTERNAL_AUTO_MODEL_ID,
  });
}

export function resolveAiModelSelectionLabel(
  selection: AiModelSelection,
): string {
  return resolveAiModelSelectionOption(selection)?.label ?? selection.modelId;
}

export function resolveAiModelSelectionOption(
  selection: AiModelSelection,
): AiModelOption | null {
  if (selection.mode === "internal") {
    return AI_INTERNAL_AGENT_OPTION;
  }

  return AI_EXTERNAL_AGENT_OPTION;
}

function isAiModelExecutionMode(value: unknown): value is AiModelExecutionMode {
  return value === "internal" || value === "external";
}
