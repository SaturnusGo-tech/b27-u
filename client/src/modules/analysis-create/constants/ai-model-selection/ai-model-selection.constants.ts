import type {AiModelSelection} from "@/shared/domain/model-selection/model-selection.types";

export type AiModelOption = Readonly<{
  modelId: string;
  label: string;
  description: string;
}>;

export const AI_INTERNAL_AUTO_MODEL_ID = "internal:auto";
export const AI_EXTERNAL_AUTO_MODEL_ID = "external:auto";

export const AI_INTERNAL_AGENT_OPTION: AiModelOption = {
  modelId: AI_INTERNAL_AUTO_MODEL_ID,
  label: "Модели с открытыми весами",
  description: "SOVA отправляет запросы моделям с открытыми весами через OpenRouter.",
};

export const AI_EXTERNAL_AGENT_OPTION: AiModelOption = {
  modelId: AI_EXTERNAL_AUTO_MODEL_ID,
  label: "Коммерческие модели",
  description: "SOVA отправляет запросы коммерческим моделям через OpenRouter.",
};

export const DEFAULT_AI_MODEL_SELECTION: AiModelSelection = {
  mode: "internal",
  modelId: AI_INTERNAL_AUTO_MODEL_ID,
};

export const AI_INTERNAL_MODEL_OPTIONS: readonly AiModelOption[] = [
  AI_INTERNAL_AGENT_OPTION,
] as const;

export const AI_EXTERNAL_MODEL_OPTIONS: readonly AiModelOption[] = [
  AI_EXTERNAL_AGENT_OPTION,
] as const;

export const AI_MODEL_SELECTION_STORAGE_KEY = "sova:analysis-model-selection";
