import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {AnalysisAgentRunMetadata} from "@/shared/domain/agent-mode";
import type {AiModelSelection} from "@/shared/domain/model-selection/model-selection.types";

const INTERNAL_AGENT_MODEL_ID = "internal:auto";
const EXTERNAL_AGENT_MODEL_ID = "external:auto";

export function buildAnalysisAgentModeMetadata(
  mode: AnalysisMode,
  selection: AiModelSelection,
): AnalysisAgentRunMetadata {
  const external = selection.mode === "external";

  return {
    enabled: true,
    executionMode: selection.mode,
    label: external
      ? "Коммерческие модели"
      : "Модели с открытыми весами",
    models: [
      {
        providerScope: external ? "external" : "internal",
        modelId: external ? EXTERNAL_AGENT_MODEL_ID : INTERNAL_AGENT_MODEL_ID,
        label: external ? "Коммерческие модели" : "Модели с открытыми весами",
        routeLabel: external ? "Коммерческие модели" : "Модели с открытыми весами",
        roleLabels: resolveRoleLabels(mode),
      },
    ],
  };
}

export function formatAnalysisAgentModeShortLabel(
  metadata: Pick<AnalysisAgentRunMetadata, "executionMode">,
): string {
  return metadata.executionMode === "external"
    ? "Коммерческие модели"
    : "Модели с открытыми весами";
}

function resolveRoleLabels(mode: AnalysisMode): readonly string[] {
  if (mode === "requirements_review") {
    return ["аудит требований"];
  }

  if (mode === "test_cases_only") {
    return ["генерация тест-кейсов"];
  }

  return ["аудит требований", "генерация тест-кейсов"];
}
