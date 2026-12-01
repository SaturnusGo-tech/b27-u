import {
  AI_MODEL_SELECTION_STORAGE_KEY,
  DEFAULT_AI_MODEL_SELECTION,
} from "@/modules/analysis-create/constants";
import {normalizeAiModelSelection} from "@/modules/analysis-create/service/ai-model-selection/ai-model-selection.service";
import type {AiModelSelection} from "@/shared/domain/model-selection/model-selection.types";

/**
 * Читает сохранённый выбор AI-модели из localStorage в клиентском контуре анализа.
 * Секреты и task payload здесь не хранятся: только mode/modelId.
 */
export function readStoredAiModelSelection(): AiModelSelection {
  if (typeof window === "undefined") {
    return DEFAULT_AI_MODEL_SELECTION;
  }

  try {
    const raw = window.localStorage.getItem(AI_MODEL_SELECTION_STORAGE_KEY);
    return normalizeAiModelSelection(raw ? JSON.parse(raw) : null);
  } catch {
    return DEFAULT_AI_MODEL_SELECTION;
  }
}

/**
 * Сохраняет выбранную AI-модель так же, как другие client-only настройки анализа.
 */
export function writeStoredAiModelSelection(
  selection: AiModelSelection,
): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    window.localStorage.setItem(
      AI_MODEL_SELECTION_STORAGE_KEY,
      JSON.stringify(selection),
    );
    return true;
  } catch {
    return false;
  }
}
