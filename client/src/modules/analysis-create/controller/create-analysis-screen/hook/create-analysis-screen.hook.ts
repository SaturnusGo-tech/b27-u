import {useToaster} from "@gravity-ui/uikit";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useCallback, useEffect, useState} from "react";
import {useLocation} from "wouter";

import {
  DEFAULT_ANALYSIS_MODE,
} from "@/modules/analysis-create/constants";
import type {CreateAnalysisWikiDocumentationRequest} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import type {AnalysisSession} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";
import {createAnalysisSession} from "@/modules/analysis-create/service/create-analysis-session/create-analysis-session.service";
import {suggestWikiDocumentationTitle} from "@/modules/analysis-create/service/wiki-documentation-title-suggestion/wiki-documentation-title-suggestion.service";
import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import {useApplicationI18n} from "@/shared/i18n";
import {resolveErrorMessage} from "@/shared/service/error-message/error-message.service";

import {useCreateAnalysisDocumentationBindings} from "../../create-analysis-documentation-bindings";
import {useCreateAnalysisModelSelection} from "../../create-analysis-model-selection";
import type {
  CreateAnalysisToastNotifier,
  CreateAnalysisToastTheme,
} from "../../create-analysis-documentation-bindings";
import {CREATE_ANALYSIS_SCREEN_COPY} from "../constants/create-analysis-screen.constants";
import {createAnalysisCreatedToastName} from "../helpers/create-analysis-screen.helpers";
import type {UseCreateAnalysisScreenControllerResult} from "../types/create-analysis-screen.types";
import {useCreateAnalysisSubmissionGuard} from "../../create-analysis-submission-guard";
import {useCreateAnalysisTemplates} from "../../create-analysis-templates";
import {useCreateAnalysisTrackerReferences} from "../../create-analysis-tracker-references";

const ACTIVE_ANALYSIS_HISTORY_QUERY_KEY = ["analysis-history-active-state"] as const;
const ANALYSIS_HISTORY_QUERY_KEY = ["analysis-history"] as const;

function analysisModeIncludesTestCases(mode: AnalysisMode): boolean {
  return mode !== "requirements_review";
}

/**
 * Собирает состояние, запросы и обработчики для сценария запуска анализа.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function useCreateAnalysisScreenController(): UseCreateAnalysisScreenControllerResult {
  const [location] = useLocation();
  const toaster = useToaster();
  const queryClient = useQueryClient();
  const {language, setLanguage} = useApplicationI18n();
  const [mode, setMode] = useState<AnalysisMode>(DEFAULT_ANALYSIS_MODE);
  const [runtimeSessionId, setRuntimeSessionId] = useState<string | null>(null);
  const [populateTrackerTask, setPopulateTrackerTask] = useState(false);
  const [publishTestCasesToTms, setPublishTestCasesToTms] = useState(
    analysisModeIncludesTestCases(DEFAULT_ANALYSIS_MODE),
  );
  const [wikiDocumentation, setWikiDocumentation] =
    useState<CreateAnalysisWikiDocumentationRequest>({
      writeConsent: false,
      mode: "draft_only",
      targetRootSlug: null,
      parentPageSlug: null,
      pageSlug: null,
      title: null,
    });

  useEffect(() => {
    const queryString = window.location.search;
    const sessionId = new URLSearchParams(queryString).get("sessionId");

    if (sessionId) {
      setRuntimeSessionId(sessionId);
    }
  }, [location]);

  const notify = useCallback<CreateAnalysisToastNotifier>(
    (name: string, title: string, content: string, theme: CreateAnalysisToastTheme) => {
      toaster.add({name, title, content, theme});
    },
    [toaster],
  );

  const tracker = useCreateAnalysisTrackerReferences({notify});
  const documentation = useCreateAnalysisDocumentationBindings({
    trackerReferences: tracker.trackerReferences,
    notify,
  });
  const modelSelection = useCreateAnalysisModelSelection();
  const templates = useCreateAnalysisTemplates({mode, notify});

  const mutation = useMutation({
    mutationFn: createAnalysisSession,
    onSuccess: (session: AnalysisSession) => {
      void queryClient.setQueryData(["analysis-session", session.sessionId], session);
      void queryClient.invalidateQueries({queryKey: ACTIVE_ANALYSIS_HISTORY_QUERY_KEY});
      void queryClient.invalidateQueries({queryKey: ANALYSIS_HISTORY_QUERY_KEY});
      notify(
        createAnalysisCreatedToastName(session.sessionId),
        CREATE_ANALYSIS_SCREEN_COPY.createSuccessTitle,
        CREATE_ANALYSIS_SCREEN_COPY.createSuccessContent,
        "success",
      );
      setRuntimeSessionId(session.sessionId);
    },
    onError: (error: unknown) =>
      notify(
        "analysis-create-error",
        CREATE_ANALYSIS_SCREEN_COPY.createErrorTitle,
        resolveErrorMessage(error, CREATE_ANALYSIS_SCREEN_COPY.createErrorFallback),
        "danger",
      ),
  });

  const wikiTitleSuggestionMutation = useMutation({
    mutationFn: suggestWikiDocumentationTitle,
    onSuccess: (suggestion) => {
      setWikiDocumentation((current) => ({
        ...current,
        title: suggestion.title,
      }));
    },
    onError: (error: unknown) =>
      notify(
        "analysis-wiki-title-suggestion-error",
        CREATE_ANALYSIS_SCREEN_COPY.wikiTitleSuggestionErrorTitle,
        resolveErrorMessage(
          error,
          CREATE_ANALYSIS_SCREEN_COPY.wikiTitleSuggestionErrorFallback,
        ),
        "warning",
      ),
  });

  const submissionGuard = useCreateAnalysisSubmissionGuard({
    notify,
    onCreate: mutation.mutate,
    onOpenExistingSession: (sessionId) => setRuntimeSessionId(sessionId),
  });

  const handleRemoveTrackerReference = useCallback(
    (reference: string) => {
      tracker.onRemoveTrackerReference(reference);
      documentation.removeBindingsForTrackerReference(reference);
    },
    [documentation, tracker],
  );
  const handleModeChange = useCallback((nextMode: AnalysisMode) => {
    setMode(nextMode);
    setPublishTestCasesToTms(analysisModeIncludesTestCases(nextMode));
  }, []);

  const handleSubmit = useCallback(() => {
    if (
      mutation.isPending ||
      submissionGuard.isApplicabilityPending ||
      submissionGuard.isPreflightPending
    ) {
      return;
    }

    submissionGuard.onSubmit({
      trackerDraft: tracker.trackerDraft,
      trackerReferences: tracker.trackerReferences,
      documentationDraft: documentation.documentationDraft,
      documentationBindings: documentation.documentationBindings,
      mode,
      modelSelection: modelSelection.selection,
      language,
      templateCode: templates.selectedTemplateCode,
      populateTrackerTask,
      publishTestCasesToTms:
        analysisModeIncludesTestCases(mode) ? publishTestCasesToTms : false,
      wikiDocumentation,
    });
  }, [
    documentation.documentationBindings,
    documentation.documentationDraft,
    language,
    modelSelection.selection,
    mode,
    mutation.isPending,
    populateTrackerTask,
    publishTestCasesToTms,
    submissionGuard,
    templates.selectedTemplateCode,
    tracker.trackerDraft,
    tracker.trackerReferences,
    wikiDocumentation,
  ]);

  const handleSuggestWikiDocumentationTitle = useCallback(() => {
    if (
      tracker.trackerReferences.length === 0 ||
      wikiTitleSuggestionMutation.isPending
    ) {
      return;
    }

    wikiTitleSuggestionMutation.mutate({
      trackerReferences: tracker.trackerReferences,
      language,
    });
  }, [
    language,
    tracker.trackerReferences,
    wikiTitleSuggestionMutation,
  ]);

  return {
    isPending:
      submissionGuard.isApplicabilityPending ||
      submissionGuard.isPreflightPending,
    formProps: {
      trackerDraft: tracker.trackerDraft,
      trackerReferences: tracker.trackerReferences,
      isDocumentationEditorExpanded: documentation.isDocumentationEditorExpanded,
      documentationDraft: documentation.documentationDraft,
      documentationBindings: documentation.documentationBindings,
      pendingDocumentationBindings: documentation.pendingDocumentationBindings,
      mode,
      modelSelection: modelSelection.selection,
      modelSelectionLabel: modelSelection.activeLabel,
      internalModelOptions: modelSelection.internalOptions,
      externalModelOptions: modelSelection.externalOptions,
      language,
      taskScopeMode: tracker.taskScopeMode,
      populateTrackerTask,
      publishTestCasesToTms,
      wikiDocumentation,
      isWikiTitleSuggestionPending: wikiTitleSuggestionMutation.isPending,
      canSuggestWikiTitle: tracker.trackerReferences.length > 0,
      templates: templates.templates,
      selectedTemplate: templates.selectedTemplate,
      selectedTemplateCode: templates.selectedTemplateCode,
      isTemplatesLoading: templates.isTemplatesLoading,
      templatesErrorMessage: templates.templatesErrorMessage,
      isTemplateCatalogDialogOpen: templates.isTemplateCatalogDialogOpen,
      applicabilityDialog: submissionGuard.applicabilityDialog,
      preflightDialog: submissionGuard.preflightDialog,
      isTrackerTraversalDialogOpen: tracker.isTrackerTraversalDialogOpen,
      includeChildTasksForPendingReferences: tracker.includeChildTasksForPendingReferences,
      isDocumentationBindingDialogOpen: documentation.isDocumentationBindingDialogOpen,
      runtimeSessionId,
      isLaunchPending: mutation.isPending,
      onTrackerDraftChange: tracker.onTrackerDraftChange,
      onAddTrackerReferences: tracker.onAddTrackerReferences,
      onRemoveTrackerReference: handleRemoveTrackerReference,
      onDocumentationEditorToggle: documentation.onDocumentationEditorToggle,
      onDocumentationDraftChange: documentation.onDocumentationDraftChange,
      onAddDocumentationDraft: documentation.onAddDocumentationDraft,
      onRemoveDocumentationBinding: documentation.onRemoveDocumentationBinding,
      onModeChange: handleModeChange,
      onModelModeSelect: modelSelection.onModeSelect,
      onInternalModelSelect: modelSelection.onInternalModelSelect,
      onLanguageChange: setLanguage,
      onTaskScopeModeChange: tracker.onTaskScopeModeChange,
      onPopulateTrackerTaskChange: setPopulateTrackerTask,
      onPublishTestCasesToTmsChange: setPublishTestCasesToTms,
      onWikiDocumentationChange: setWikiDocumentation,
      onSuggestWikiDocumentationTitle: handleSuggestWikiDocumentationTitle,
      onTemplateCatalogDialogOpen: templates.onTemplateCatalogDialogOpen,
      onTemplateCatalogDialogClose: templates.onTemplateCatalogDialogClose,
      onTemplateSelect: templates.onTemplateSelect,
      onTemplatesRetry: templates.onTemplatesRetry,
      onApplicabilityDialogClose: submissionGuard.onApplicabilityDialogClose,
      onApplicabilityWarningConfirm: submissionGuard.onApplicabilityWarningConfirm,
      onPreflightDialogClose: submissionGuard.onPreflightDialogClose,
      onPreflightWarningConfirm: submissionGuard.onPreflightWarningConfirm,
      onPreflightDisplayNameChange: submissionGuard.onPreflightDisplayNameChange,
      onPreflightLaunchAllowedScopes: submissionGuard.onPreflightLaunchAllowedScopes,
      onPreflightOpenExistingSession: submissionGuard.onPreflightOpenExistingSession,
      onTrackerTraversalDialogClose: tracker.onTrackerTraversalDialogClose,
      onTrackerTraversalDialogConfirm: tracker.onTrackerTraversalDialogConfirm,
      onIncludeChildTasksForPendingReferencesChange:
        tracker.onIncludeChildTasksForPendingReferencesChange,
      onDocumentationBindingDialogClose: documentation.onDocumentationBindingDialogClose,
      onDocumentationBindingDialogConfirm: documentation.onDocumentationBindingDialogConfirm,
      onPendingDocumentationTrackerReferenceChange:
        documentation.onPendingDocumentationTrackerReferenceChange,
      onSubmit: handleSubmit,
    },
  };
}
