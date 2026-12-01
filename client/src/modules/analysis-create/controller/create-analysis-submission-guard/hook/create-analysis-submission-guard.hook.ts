import {useMutation} from "@tanstack/react-query";
import {useCallback, useState} from "react";

import type {AnalysisSessionPreflightAssessment} from "@/modules/analysis-create/domain/analysis-session-preflight/analysis-session-preflight.types";
import type {CreateAnalysisRequest} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import {assessAnalysisTemplateApplicability} from "@/modules/analysis-create/service/analysis-template-applicability/analysis-template-applicability.service";
import {toAnalysisTemplateApplicabilityRequest} from "@/modules/analysis-create/service/analysis-template-applicability-request/analysis-template-applicability-request.service";
import {inspectAnalysisSessionPreflight} from "@/modules/analysis-create/service/analysis-session-preflight/analysis-session-preflight.service";
import {
  findFirstActiveDuplicateSessionId,
  omitBlockedAnalysisScopes,
} from "@/modules/analysis-create/service/analysis-session-preflight-request/analysis-session-preflight-request.service";
import {prepareCreateAnalysisSubmission} from "@/modules/analysis-create/service/create-analysis-submission";
import type {PrepareCreateAnalysisSubmissionInput} from "@/modules/analysis-create/service/create-analysis-submission";
import {resolveErrorMessage} from "@/shared/service/error-message/error-message.service";

import {CREATE_ANALYSIS_SCREEN_COPY} from "../../create-analysis-screen/constants/create-analysis-screen.constants";
import type {
  CreateAnalysisApplicabilityDialogState,
  CreateAnalysisPreflightDialogState,
  UseCreateAnalysisSubmissionGuardInput,
  UseCreateAnalysisSubmissionGuardResult,
} from "../types/create-analysis-submission-guard.types";

/**
 * Собирает состояние, запросы и обработчики для сценария запуска анализа.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function useCreateAnalysisSubmissionGuard(
  input: UseCreateAnalysisSubmissionGuardInput,
): UseCreateAnalysisSubmissionGuardResult {
  const {notify, onCreate, onOpenExistingSession} = input;
  const [applicabilityDialog, setApplicabilityDialog] =
    useState<CreateAnalysisApplicabilityDialogState | null>(null);
  const [preflightDialog, setPreflightDialog] =
    useState<CreateAnalysisPreflightDialogState | null>(null);
  const [pendingApplicabilityRequest, setPendingApplicabilityRequest] =
    useState<CreateAnalysisRequest | null>(null);
  const [pendingPreflightRequest, setPendingPreflightRequest] =
    useState<CreateAnalysisRequest | null>(null);

  const applicabilityMutation = useMutation({
    mutationFn: assessAnalysisTemplateApplicability,
  });
  const preflightMutation = useMutation({
    mutationFn: inspectAnalysisSessionPreflight,
  });
  const evaluatePreflight = useCallback(
    async (request: CreateAnalysisRequest) => {
      try {
        const assessment = await preflightMutation.mutateAsync(request);
        if (assessment.status === "ready" || assessment.status === "warning") {
          onCreate(withDisplayName(request, assessment.suggestedDisplayName));
          return;
        }

        const filteredRequest = omitBlockedAnalysisScopes(request, assessment);
        if (filteredRequest) {
          onCreate(withDisplayName(filteredRequest, assessment.suggestedDisplayName));
          return;
        }

        const activeDuplicateSessionId = findFirstActiveDuplicateSessionId(assessment);
        if (activeDuplicateSessionId) {
          onOpenExistingSession(activeDuplicateSessionId);
          return;
        }

        notify(
          "analysis-session-preflight-blocked",
          CREATE_ANALYSIS_SCREEN_COPY.preflightCheckErrorTitle,
          CREATE_ANALYSIS_SCREEN_COPY.preflightCheckErrorFallback,
          "warning",
        );
      } catch (error: unknown) {
        notify(
          "analysis-session-preflight-check-error",
          CREATE_ANALYSIS_SCREEN_COPY.preflightCheckErrorTitle,
          resolveErrorMessage(
            error,
            CREATE_ANALYSIS_SCREEN_COPY.preflightCheckErrorFallback,
          ),
          "danger",
        );
      }
    },
    [notify, onCreate, onOpenExistingSession, preflightMutation],
  );
  const evaluateSubmission = useCallback(
    async (submissionInput: PrepareCreateAnalysisSubmissionInput) => {
      if (applicabilityMutation.isPending || preflightMutation.isPending) {
        return;
      }
      const prepared = prepareCreateAnalysisSubmission(submissionInput);
      if (prepared.status === "invalid") {
        notify(
          "analysis-create-validation-error",
          CREATE_ANALYSIS_SCREEN_COPY.validationTitle,
          prepared.validationMessages.join(" "),
          "warning",
        );
        return;
      }
      try {
        const request = prepared.submission.request;
        const assessment = await applicabilityMutation.mutateAsync(
          toAnalysisTemplateApplicabilityRequest(request),
        );
        if (assessment.status === "blocked") {
          setPendingApplicabilityRequest(null);
          setApplicabilityDialog({
            status: "blocked",
            messages: assessment.blockingIssues.map((issue) => issue.message),
          });
          return;
        }
        if (assessment.status === "warning") {
          setPendingApplicabilityRequest(request);
          setApplicabilityDialog({
            status: "warning",
            messages: assessment.warnings.map((issue) => issue.message),
          });
          return;
        }
        await evaluatePreflight(request);
      } catch (error: unknown) {
        notify(
          "analysis-template-applicability-check-error",
          CREATE_ANALYSIS_SCREEN_COPY.applicabilityCheckErrorTitle,
          resolveErrorMessage(
            error,
            CREATE_ANALYSIS_SCREEN_COPY.applicabilityCheckErrorFallback,
          ),
          "danger",
        );
      }
    },
    [applicabilityMutation, evaluatePreflight, notify, preflightMutation.isPending],
  );

  const handleSubmit = useCallback(
    (submissionInput: PrepareCreateAnalysisSubmissionInput) => {
      void evaluateSubmission(submissionInput);
    },
    [evaluateSubmission],
  );
  const handleApplicabilityDialogClose = useCallback(() => {
    setApplicabilityDialog(null);
    setPendingApplicabilityRequest(null);
  }, []);
  const handleApplicabilityWarningConfirm = useCallback(() => {
    if (applicabilityDialog?.status !== "warning" || !pendingApplicabilityRequest) {
      return;
    }

    setApplicabilityDialog(null);
    setPendingApplicabilityRequest(null);
    void evaluatePreflight(pendingApplicabilityRequest);
  }, [applicabilityDialog, evaluatePreflight, pendingApplicabilityRequest]);

  const handlePreflightDialogClose = useCallback(() => {
    setPreflightDialog(null);
    setPendingPreflightRequest(null);
  }, []);

  const handlePreflightWarningConfirm = useCallback(() => {
    if (preflightDialog?.assessment.status !== "warning" || !pendingPreflightRequest) {
      return;
    }

    onCreate(withDisplayName(
      pendingPreflightRequest,
      preflightDialog.displayName || preflightDialog.assessment.suggestedDisplayName,
    ));
    setPreflightDialog(null);
    setPendingPreflightRequest(null);
  }, [onCreate, pendingPreflightRequest, preflightDialog]);

  const handlePreflightDisplayNameChange = useCallback((value: string) => {
    setPreflightDialog((current) =>
      current
        ? {
            ...current,
            displayName: value,
          }
        : current,
    );
  }, []);

  const handlePreflightLaunchAllowedScopes = useCallback(() => {
    if (preflightDialog?.assessment.status !== "blocked" || !pendingPreflightRequest) {
      return;
    }

    const filteredRequest = omitBlockedAnalysisScopes(
      pendingPreflightRequest,
      preflightDialog.assessment,
    );

    if (!filteredRequest) {
      return;
    }

    onCreate(withDisplayName(
      filteredRequest,
      preflightDialog.displayName || preflightDialog.assessment.suggestedDisplayName,
    ));
    setPreflightDialog(null);
    setPendingPreflightRequest(null);
  }, [onCreate, pendingPreflightRequest, preflightDialog]);

  const handlePreflightOpenExistingSession = useCallback(() => {
    const assessment = preflightDialog?.assessment;
    if (!assessment) return;

    const sessionId = findFirstActiveDuplicateSessionId(assessment);
    if (!sessionId) return;

    setPreflightDialog(null);
    setPendingPreflightRequest(null);
    onOpenExistingSession(sessionId);
  }, [onOpenExistingSession, preflightDialog]);

  return {
    isApplicabilityPending: applicabilityMutation.isPending,
    isPreflightPending: preflightMutation.isPending,
    applicabilityDialog,
    preflightDialog,
    onSubmit: handleSubmit,
    onApplicabilityDialogClose: handleApplicabilityDialogClose,
    onApplicabilityWarningConfirm: handleApplicabilityWarningConfirm,
    onPreflightDialogClose: handlePreflightDialogClose,
    onPreflightWarningConfirm: handlePreflightWarningConfirm,
    onPreflightDisplayNameChange: handlePreflightDisplayNameChange,
    onPreflightLaunchAllowedScopes: handlePreflightLaunchAllowedScopes,
    onPreflightOpenExistingSession: handlePreflightOpenExistingSession,
  };
}

function withDisplayName(
  request: CreateAnalysisRequest,
  displayName: string,
): CreateAnalysisRequest {
  return {
    ...request,
    displayName: displayName.trim() || request.displayName,
  };
}
