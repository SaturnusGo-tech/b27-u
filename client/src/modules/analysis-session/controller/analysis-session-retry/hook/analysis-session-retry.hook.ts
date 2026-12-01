import {useToaster} from "@gravity-ui/uikit";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useCallback, useMemo} from "react";
import {useLocation} from "wouter";

import type {AnalysisSession} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";
import {retryFailedAnalysisSession} from "@/modules/analysis-session/repository/analysis-session-retry/analysis-session-retry.repository";
import type {AnalysisSessionRetryOption} from "@/modules/analysis-session/ui/items/analysis-session-topbar-progress/types/types";
import {resolveErrorMessage} from "@/shared/service/error-message/error-message.service";

import {ANALYSIS_SESSION_RETRY_COPY} from "../../analysis-session-screen/constants/analysis-session-screen.constants";

const ACTIVE_ANALYSIS_HISTORY_QUERY_KEY = ["analysis-history-active-state"] as const;
const ANALYSIS_HISTORY_QUERY_KEY = ["analysis-history"] as const;

/**
 * Собирает состояние, запросы и обработчики для экрана хода анализа и live-прогресса.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function useAnalysisSessionRetry(session: AnalysisSession | null): Readonly<{
  canRetry: boolean;
  retryOptions: readonly AnalysisSessionRetryOption[];
  isRetryPending: boolean;
  onRetryAll: () => void;
  onRetryReference: (reference: string) => void;
}> {
  const [, navigate] = useLocation();
  const toaster = useToaster();
  const queryClient = useQueryClient();

  const retryOptions = useMemo<readonly AnalysisSessionRetryOption[]>(
    () =>
      session?.request.trackerReferences.map((item) => ({
        reference: item.reference,
        label: resolveRetryOptionLabel(item.reference),
      })) ?? [],
    [session],
  );

  const mutation = useMutation({
    mutationFn: (trackerReferences?: readonly string[]) => {
      if (!session) {
        throw new Error("Failed analysis session is not loaded");
      }

      return retryFailedAnalysisSession({
        sessionId: session.sessionId,
        ...(trackerReferences ? {trackerReferences} : {}),
      });
    },
    onSuccess: (nextSession) => {
      void queryClient.invalidateQueries({
        queryKey: ACTIVE_ANALYSIS_HISTORY_QUERY_KEY,
      });
      void queryClient.invalidateQueries({queryKey: ANALYSIS_HISTORY_QUERY_KEY});
      toaster.add({
        name: `analysis-retry-success-${nextSession.sessionId}`,
        title: ANALYSIS_SESSION_RETRY_COPY.successTitle,
        content: ANALYSIS_SESSION_RETRY_COPY.successContent,
        theme: "success",
      });
      navigate(`/analysis/${nextSession.sessionId}`);
    },
    onError: (error: unknown) => {
      toaster.add({
        name: "analysis-retry-error",
        title: ANALYSIS_SESSION_RETRY_COPY.errorTitle,
        content: resolveErrorMessage(
          error,
          ANALYSIS_SESSION_RETRY_COPY.errorFallback,
        ),
        theme: "danger",
      });
    },
  });

  const onRetryAll = useCallback(() => {
    if (!session || mutation.isPending) return;
    mutation.mutate(undefined);
  }, [mutation, session]);

  const onRetryReference = useCallback(
    (reference: string) => {
      if (!session || mutation.isPending) return;
      mutation.mutate([reference]);
    },
    [mutation, session],
  );

  return {
    canRetry: session?.status === "failed",
    retryOptions,
    isRetryPending: mutation.isPending,
    onRetryAll,
    onRetryReference,
  };
}

function resolveRetryOptionLabel(reference: string): string {
  try {
    const pathname = new URL(reference).pathname;
    const pathSegments = pathname.split("/").filter(Boolean);
    const key = pathSegments[pathSegments.length - 1];

    return key ? decodeURIComponent(key) : reference;
  } catch {
    return reference;
  }
}
