import {
  ANALYSIS_PROGRESS_EVENT_STATUS_LABELS,
  ANALYSIS_STAGE_LABELS,
} from "@/modules/analysis-session/constants";
import type {
  ProgressEvent,
  ProgressEventStageFilter,
  ProgressEventStatusFilter,
} from "@/modules/analysis-session/domain/progress-event/progress-event.types";

/**
 * Возвращает `Progress Events For Listing` в сервисном слое экрана хода анализа и live-прогресса.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function getProgressEventsForListing(
  events: readonly ProgressEvent[],
): ProgressEvent[] {
  const completedStageSequenceByStage = new Map<string, number>();
  const completedAgentStepSequenceByStep = new Map<string, number>();
  const completedSourceReadSequenceBySource = new Map<string, number>();

  events.forEach((event) => {
    if (event.eventType === "stage_completed") {
      const stageKey = resolveStageProgressKey(event);
      const currentCompletedSequence = completedStageSequenceByStage.get(stageKey);

      if (
        currentCompletedSequence === undefined ||
        event.sequence > currentCompletedSequence
      ) {
        completedStageSequenceByStage.set(stageKey, event.sequence);
      }
    }

    if (
      event.eventType === "agent_step_completed" ||
      event.eventType === "agent_step_failed"
    ) {
      const stepKey = resolveAgentStepProgressKey(event);
      const currentCompletedSequence =
        completedAgentStepSequenceByStep.get(stepKey);

      if (
        currentCompletedSequence === undefined ||
        event.sequence > currentCompletedSequence
      ) {
        completedAgentStepSequenceByStep.set(stepKey, event.sequence);
      }
    }

    if (
      event.eventType === "source_read_completed" ||
      event.eventType === "source_read_failed"
    ) {
      const sourceKey = resolveSourceReadProgressKey(event);
      const currentCompletedSequence =
        completedSourceReadSequenceBySource.get(sourceKey);

      if (
        currentCompletedSequence === undefined ||
        event.sequence > currentCompletedSequence
      ) {
        completedSourceReadSequenceBySource.set(sourceKey, event.sequence);
      }
    }
  });

  return events.filter((event) => {
    if (event.eventType === "stage_started") {
      const completedSequence =
        completedStageSequenceByStage.get(resolveStageProgressKey(event));

      return completedSequence === undefined || event.sequence > completedSequence;
    }

    if (event.eventType === "agent_step_started") {
      const completedSequence =
        completedAgentStepSequenceByStep.get(resolveAgentStepProgressKey(event));

      return completedSequence === undefined || event.sequence > completedSequence;
    }

    if (event.eventType === "source_read_started") {
      const completedSequence =
        completedSourceReadSequenceBySource.get(resolveSourceReadProgressKey(event));

      return completedSequence === undefined || event.sequence > completedSequence;
    }

    return true;
  });
}

/**
 * Фильтрует `Progress Events` для экрана хода анализа и live-прогресса.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function filterProgressEvents(params: Readonly<{
  events: readonly ProgressEvent[];
  searchValue: string;
  statusFilter: ProgressEventStatusFilter;
  stageFilter: ProgressEventStageFilter;
}>): ProgressEvent[] {
  const normalizedSearchValue = normalizeSearchValue(params.searchValue);

  return params.events.filter((event) => {
    if (params.statusFilter !== "all" && event.status !== params.statusFilter) {
      return false;
    }

    if (params.stageFilter !== "all" && event.stage !== params.stageFilter) {
      return false;
    }

    if (!normalizedSearchValue) {
      return true;
    }

    const searchableValue = [
      String(event.sequence),
      event.message,
      ANALYSIS_PROGRESS_EVENT_STATUS_LABELS[event.status],
      ANALYSIS_STAGE_LABELS[event.stage],
      readSearchablePayloadValue(event, "trackerKey"),
      readSearchablePayloadValue(event, "trackerReference"),
      readSearchablePayloadValue(event, "scopeIndex"),
    ]
      .join(" ")
      .toLocaleLowerCase("ru-RU");

    return searchableValue.includes(normalizedSearchValue);
  });
}

function normalizeSearchValue(value: string): string {
  return value.trim().toLocaleLowerCase("ru-RU");
}
function resolveStageProgressKey(event: ProgressEvent): string {
  const scopeId = event.payload?.scopeId;
  return `${event.stage}:${typeof scopeId === "string" ? scopeId : "session"}`;
}

function resolveAgentStepProgressKey(event: ProgressEvent): string {
  const scopeId = readPayloadString(event, "scopeId") ?? "session";
  const stepId = readPayloadString(event, "stepId");
  const toolName = readPayloadString(event, "toolName") ?? "unknown_tool";
  const stepOrder = readPayloadString(event, "stepOrder") ?? "unknown_order";

  return stepId
    ? `${scopeId}:${stepId}`
    : `${scopeId}:${event.stage}:${toolName}:${stepOrder}`;
}

function resolveSourceReadProgressKey(event: ProgressEvent): string {
  const scopeId = readPayloadString(event, "scopeId") ?? "session";
  const sourceType = readPayloadString(event, "sourceType") ?? "source";
  const sourceId =
    readPayloadString(event, "sourceId") ??
    readPayloadString(event, "taskKey") ??
    readPayloadString(event, "trackerKey") ??
    readPayloadString(event, "documentationUrl") ??
    event.message;
  const toolName = readPayloadString(event, "toolName") ?? "unknown_tool";

  return `${scopeId}:${sourceType}:${sourceId}:${toolName}`;
}

function readPayloadString(event: ProgressEvent, key: string): string | null {
  const value = event.payload?.[key];
  return value === null || value === undefined ? null : String(value);
}

function readSearchablePayloadValue(
  event: ProgressEvent,
  key: string,
): string {
  const value = event.payload?.[key];
  return value === null || value === undefined ? "" : String(value);
}
