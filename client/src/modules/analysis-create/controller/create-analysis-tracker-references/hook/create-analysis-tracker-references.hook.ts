import {useCallback, useState} from "react";

import {MAX_TRACKER_REFERENCES} from "@/modules/analysis-create/constants";
import type {
  CreateAnalysisTaskScopeMode,
  CreateAnalysisTrackerReference,
} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import {
  appendTrackerReferences,
  parseTrackerReferenceDraft,
} from "@/modules/analysis-create/service/tracker-reference-input/tracker-reference-input.service";

import {CREATE_ANALYSIS_SCREEN_COPY} from "../../create-analysis-screen/constants/create-analysis-screen.constants";
import {
  createTrackerReferencesAddedContent,
  createTrackerReferencesAddedToastName,
} from "../../create-analysis-screen/helpers/create-analysis-screen.helpers";
import type {
  UseCreateAnalysisTrackerReferencesInput,
  UseCreateAnalysisTrackerReferencesResult,
} from "../types/create-analysis-tracker-references.types";

const DEFAULT_TASK_SCOPE_MODE: CreateAnalysisTaskScopeMode = "auto";

function taskScopeModeIncludesChildTasks(
  mode: CreateAnalysisTaskScopeMode,
): boolean {
  return mode === "auto";
}

/**
 * Собирает состояние, запросы и обработчики для сценария запуска анализа.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function useCreateAnalysisTrackerReferences(
  input: UseCreateAnalysisTrackerReferencesInput,
): UseCreateAnalysisTrackerReferencesResult {
  const {notify} = input;
  const [trackerDraft, setTrackerDraft] = useState("");
  const [trackerReferences, setTrackerReferences] = useState<
    readonly CreateAnalysisTrackerReference[]
  >([]);
  const [taskScopeMode, setTaskScopeMode] =
    useState<CreateAnalysisTaskScopeMode>(DEFAULT_TASK_SCOPE_MODE);
  const includeChildTasks = taskScopeModeIncludesChildTasks(taskScopeMode);

  const handleTrackerTraversalDialogClose = useCallback(() => undefined, []);

  const handleAddTrackerReferences = useCallback(() => {
    const parsedReferences = parseTrackerReferenceDraft(trackerDraft);
    if (parsedReferences.length === 0) {
      notify(
        "analysis-reference-empty",
        CREATE_ANALYSIS_SCREEN_COPY.emptyReferenceTitle,
        CREATE_ANALYSIS_SCREEN_COPY.emptyReferenceContent,
        "warning",
      );
      return;
    }

    const preview = appendTrackerReferences(
      trackerReferences,
      parsedReferences,
      includeChildTasks,
    );

    if (preview.length > MAX_TRACKER_REFERENCES) {
      notify(
        "analysis-reference-limit",
        CREATE_ANALYSIS_SCREEN_COPY.limitReferenceTitle,
        CREATE_ANALYSIS_SCREEN_COPY.limitReferenceContent,
        "warning",
      );
      return;
    }

    if (preview.length === trackerReferences.length) {
      notify(
        "analysis-reference-duplicate",
        CREATE_ANALYSIS_SCREEN_COPY.duplicateReferenceTitle,
        CREATE_ANALYSIS_SCREEN_COPY.duplicateReferenceContent,
        "warning",
      );
      return;
    }

    const addedCount = preview.length - trackerReferences.length;
    setTrackerReferences([...preview]);
    setTrackerDraft("");
    notify(
      createTrackerReferencesAddedToastName(addedCount),
      CREATE_ANALYSIS_SCREEN_COPY.referencesAddedTitle,
      createTrackerReferencesAddedContent(addedCount),
      "success",
    );
  }, [includeChildTasks, notify, trackerDraft, trackerReferences]);

  const handleTaskScopeModeChange = useCallback(
    (nextMode: CreateAnalysisTaskScopeMode) => {
      const nextIncludeChildTasks = taskScopeModeIncludesChildTasks(nextMode);

      setTaskScopeMode(nextMode);
      setTrackerReferences((current) =>
        current.map((reference) =>
          reference.includeChildTasks === nextIncludeChildTasks
            ? reference
            : {
                ...reference,
                includeChildTasks: nextIncludeChildTasks,
              },
        ),
      );
    },
    [],
  );

  const handleTrackerTraversalDialogConfirm = useCallback(() => undefined, []);

  const handleRemoveTrackerReference = useCallback((reference: string) => {
    setTrackerReferences((current) =>
      current.filter((item) => item.reference !== reference),
    );
  }, []);

  return {
    trackerDraft,
    trackerReferences,
    taskScopeMode,
    pendingTrackerReferences: [],
    isTrackerTraversalDialogOpen: false,
    includeChildTasksForPendingReferences: includeChildTasks,
    onTrackerDraftChange: setTrackerDraft,
    onTaskScopeModeChange: handleTaskScopeModeChange,
    onAddTrackerReferences: handleAddTrackerReferences,
    onRemoveTrackerReference: handleRemoveTrackerReference,
    onTrackerTraversalDialogClose: handleTrackerTraversalDialogClose,
    onTrackerTraversalDialogConfirm: handleTrackerTraversalDialogConfirm,
    onIncludeChildTasksForPendingReferencesChange:
      handleTrackerTraversalDialogClose,
  };
}
