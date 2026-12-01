import type {AiModelOption} from "@/modules/analysis-create/constants";
import type {
  AiModelExecutionMode,
  AiModelSelection,
} from "@/shared/domain/model-selection/model-selection.types";

export type CreateAnalysisModelSelectorProps = Readonly<{
  selection: AiModelSelection;
  activeLabel: string;
  internalOptions: readonly AiModelOption[];
  externalOptions: readonly AiModelOption[];
  onModeSelect: (mode: AiModelExecutionMode) => void;
  onInternalModelSelect: (modelId: string) => void;
}>;
