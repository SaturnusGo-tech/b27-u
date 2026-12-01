import {useCallback, useState} from "react";

import type {CreateAnalysisDocumentationBinding} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import {isHttpUrl} from "@/modules/analysis-create/service/create-analysis-form-validation/helpers/create-analysis-form-validation.helpers";
import {
  appendDocumentationBindings,
  removeDocumentationBinding,
  removeDocumentationBindingsForTrackerReference,
} from "@/modules/analysis-create/service/documentation-binding-input/documentation-binding-input.service";
import {parseDocumentationReferenceDraft} from "@/modules/analysis-create/service/documentation-reference-input/documentation-reference-input.service";
import {inspectDocumentationSources} from "@/modules/analysis-create/service/inspect-documentation-sources/inspect-documentation-sources.service";
import {resolveErrorMessage} from "@/shared/service/error-message/error-message.service";

import {CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY} from "../constants/create-analysis-documentation-bindings.constants";
import type {
  PendingDocumentationBinding,
  UseCreateAnalysisDocumentationBindingsInput,
  UseCreateAnalysisDocumentationBindingsResult,
} from "../types/create-analysis-documentation-bindings.types";

/**
 * Собирает состояние, запросы и обработчики для сценария запуска анализа.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function useCreateAnalysisDocumentationBindings(
  input: UseCreateAnalysisDocumentationBindingsInput,
): UseCreateAnalysisDocumentationBindingsResult {
  const [isDocumentationEditorExpanded, setIsDocumentationEditorExpanded] =
    useState(false);
  const [documentationDraft, setDocumentationDraft] = useState("");
  const [documentationBindings, setDocumentationBindings] = useState<
    readonly CreateAnalysisDocumentationBinding[]
  >([]);
  const [pendingDocumentationBindings, setPendingDocumentationBindings] =
    useState<readonly PendingDocumentationBinding[]>([]);
  const [
    isDocumentationBindingDialogOpen,
    setIsDocumentationBindingDialogOpen,
  ] = useState(false);

  const handleDocumentationEditorToggle = useCallback(() => {
    setIsDocumentationEditorExpanded((current) => !current);
  }, []);

  const handleDocumentationBindingDialogClose = useCallback(() => {
    setPendingDocumentationBindings([]);
    setIsDocumentationBindingDialogOpen(false);
  }, []);

  const handleAddDocumentationDraft = useCallback(async () => {
    if (input.trackerReferences.length === 0) {
      input.notify(
        "analysis-documentation-tracker-required",
        CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.trackerRequiredTitle,
        CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.trackerRequiredContent,
        "warning",
      );
      return;
    }

    const parsedDocumentationUrls = parseDocumentationReferenceDraft(
      documentationDraft,
    );

    if (parsedDocumentationUrls.length === 0) {
      input.notify(
        "analysis-documentation-empty",
        CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.emptyTitle,
        CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.emptyContent,
        "warning",
      );
      return;
    }

    if (parsedDocumentationUrls.some((url) => !isHttpUrl(url))) {
      input.notify(
        "analysis-documentation-invalid",
        CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.invalidTitle,
        CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.invalidContent,
        "warning",
      );
      return;
    }

    try {
      const inspection = await inspectDocumentationSources({
        documentationUrls: parsedDocumentationUrls,
      });

      setPendingDocumentationBindings(
        inspection.sources.map((source) => ({
          documentationUrl: source.documentationUrl,
          sourceKind: source.sourceKind,
          trackerReference: null,
        })),
      );
      setIsDocumentationBindingDialogOpen(true);
    } catch (error) {
      input.notify(
        "analysis-documentation-inspection-failed",
        CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.inspectionFailedTitle,
        resolveErrorMessage(
          error,
          CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.inspectionFailedFallback,
        ),
        "danger",
      );
    }
  }, [documentationDraft, input]);

  const handlePendingDocumentationTrackerReferenceChange = useCallback(
    (documentationUrl: string, trackerReference: string | null) => {
      setPendingDocumentationBindings((current) =>
        current.map((binding) =>
          binding.documentationUrl === documentationUrl
            ? {...binding, trackerReference}
            : binding,
        ),
      );
    },
    [],
  );

  const handleDocumentationBindingDialogConfirm = useCallback(() => {
    if (
      pendingDocumentationBindings.some(
        (binding) => !binding.trackerReference,
      )
    ) {
      input.notify(
        "analysis-documentation-target-required",
        CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.targetRequiredTitle,
        CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.targetRequiredContent,
        "warning",
      );
      return;
    }

    const additions = pendingDocumentationBindings.map((binding) => ({
      documentationUrl: binding.documentationUrl,
      trackerReference: binding.trackerReference as string,
      sourceKind: binding.sourceKind,
    }));

    const nextBindings = appendDocumentationBindings(
      documentationBindings,
      additions,
    );

    const addedCount = nextBindings.length - documentationBindings.length;

    if (addedCount === 0) {
      input.notify(
        "analysis-documentation-duplicate",
        CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.duplicateTitle,
        CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.duplicateContent,
        "warning",
      );
      handleDocumentationBindingDialogClose();
      return;
    }

    setDocumentationBindings(nextBindings);
    setDocumentationDraft("");

    input.notify(
      `analysis-documentation-added-${addedCount}`,
      CREATE_ANALYSIS_DOCUMENTATION_BINDINGS_COPY.addedTitle,
      createDocumentationBindingAddedContent(addedCount),
      "success",
    );

    handleDocumentationBindingDialogClose();
  }, [
    documentationBindings,
    handleDocumentationBindingDialogClose,
    input,
    pendingDocumentationBindings,
  ]);

  const handleRemoveDocumentationBinding = useCallback(
    (binding: CreateAnalysisDocumentationBinding) => {
      setDocumentationBindings((current) =>
        removeDocumentationBinding(current, binding),
      );
    },
    [],
  );

  const handleRemoveBindingsForTrackerReference = useCallback(
    (trackerReference: string) => {
      setDocumentationBindings((current) =>
        removeDocumentationBindingsForTrackerReference(
          current,
          trackerReference,
        ),
      );

      setPendingDocumentationBindings((current) =>
        current.map((binding) =>
          binding.trackerReference === trackerReference
            ? {...binding, trackerReference: null}
            : binding,
        ),
      );
    },
    [],
  );

  return {
    isDocumentationEditorExpanded,
    documentationDraft,
    documentationBindings,
    pendingDocumentationBindings,
    isDocumentationBindingDialogOpen,
    onDocumentationEditorToggle: handleDocumentationEditorToggle,
    onDocumentationDraftChange: setDocumentationDraft,
    onAddDocumentationDraft: handleAddDocumentationDraft,
    onDocumentationBindingDialogClose:
      handleDocumentationBindingDialogClose,
    onDocumentationBindingDialogConfirm:
      handleDocumentationBindingDialogConfirm,
    onPendingDocumentationTrackerReferenceChange:
      handlePendingDocumentationTrackerReferenceChange,
    onRemoveDocumentationBinding: handleRemoveDocumentationBinding,
    removeBindingsForTrackerReference:
      handleRemoveBindingsForTrackerReference,
  };
}

function createDocumentationBindingAddedContent(count: number): string {
  const documentationBindingCountLabel = resolveDocumentationBindingCountLabel(count);

  if (documentationBindingCountLabel === "привязка документации") {
    return `Добавлена ${count} привязка документации.`;
  }

  if (documentationBindingCountLabel === "привязки документации") {
    return `Добавлены ${count} привязки документации.`;
  }

  return `Добавлено ${count} привязок документации.`;
}

function resolveDocumentationBindingCountLabel(count: number): string {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return "привязок документации";
  }

  if (lastDigit === 1) {
    return "привязка документации";
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return "привязки документации";
  }

  return "привязок документации";
}
