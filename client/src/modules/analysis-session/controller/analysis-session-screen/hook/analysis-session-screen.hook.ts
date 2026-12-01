import {useToaster} from "@gravity-ui/uikit";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useEffect, useMemo, useRef, useState} from "react";
import {useLocation, useParams} from "wouter";

import {
  ANALYSIS_PROGRESS_STAGE_FILTER_ALL,
  ANALYSIS_PROGRESS_STATUS_FILTER_ALL,
  ANALYSIS_SESSION_PROGRESS_THEME,
} from "@/modules/analysis-session/constants";
import type {
  ProgressEvent,
  ProgressEventStageFilter,
  ProgressEventStatusFilter,
} from "@/modules/analysis-session/domain/progress-event/progress-event.types";
import type {AnalysisScopeProgressItem} from "@/modules/analysis-session/domain/analysis-scope-progress/analysis-scope-progress.types";
import type {AnalysisResultArtifact} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import {downloadAnalysisReviewReport} from "@/modules/analysis-result/service/review-report-download/review-report-download.service";
import {
  cancelAnalysisSession,
  getAnalysisSession,
} from "@/modules/analysis-session/repository/analysis-session-status/analysis-session-status.repository";
import {subscribeToAnalysisProgress} from "@/modules/analysis-session/repository/analysis-session-stream/analysis-session-stream.repository";
import {getAnalysisSessionActions} from "@/modules/analysis-session/service/analysis-session-actions/analysis-session-actions.service";
import {
  filterProgressEvents,
  getProgressEventsForListing,
} from "@/modules/analysis-session/service/filter-progress-events/filter-progress-events.service";
import {mergeProgressEvent} from "@/modules/analysis-session/service/progress-event-merge/progress-event-merge.service";
import {getSessionProgressValue} from "@/modules/analysis-session/service/session-progress-value/session-progress-value.service";
import {buildAnalysisScopeProgress} from "@/modules/analysis-session/service/analysis-scope-progress/analysis-scope-progress.service";
import {isTerminalSessionStatus} from "@/modules/analysis-session/service/terminal-session-status/terminal-session-status.service";
import {getResultCasesUrl} from "@/shared/config/tms-test-cases-url/tms-test-cases-url";
import {sanitizeExternalHref} from "@/shared/security/url/safe-url";
import {resolveErrorMessage} from "@/shared/service/error-message/error-message.service";

import {ANALYSIS_SESSION_SCREEN_COPY} from "../constants/analysis-session-screen.constants";
import {useAnalysisSessionRetry} from "../../analysis-session-retry";
import type {UseAnalysisSessionScreenControllerResult} from "../types/analysis-session-screen.types";

const ACTIVE_ANALYSIS_JOBS_QUERY_KEY = ["analysis-active-jobs"] as const;
const ACTIVE_ANALYSIS_HISTORY_QUERY_KEY = ["analysis-history-active-state"] as const;
const ANALYSIS_HISTORY_QUERY_KEY = ["analysis-history"] as const;

/**
 * Собирает состояние, запросы и обработчики для экрана хода анализа и live-прогресса.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function useAnalysisSessionScreenController(): UseAnalysisSessionScreenControllerResult {
  const [, navigate] = useLocation();
  const toaster = useToaster();
  const queryClient = useQueryClient();
  const {sessionId = ""} = useParams<{sessionId: string}>();
  const latestSequence = useRef(0);

  const [events, setEvents] = useState<ProgressEvent[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<ProgressEventStatusFilter>(ANALYSIS_PROGRESS_STATUS_FILTER_ALL);
  const [stageFilter, setStageFilter] =
    useState<ProgressEventStageFilter>(ANALYSIS_PROGRESS_STAGE_FILTER_ALL);

  const query = useQuery({
    queryKey: ["analysis-session", sessionId],
    queryFn: () => getAnalysisSession(sessionId),
    enabled: Boolean(sessionId),
    refetchInterval: (state) => {
      const session = state.state.data;

      return session && isTerminalSessionStatus(session.status)
        ? false
        : 2_000;
    },
  });

  const retry = useAnalysisSessionRetry(query.data ?? null);
  const cancelMutation = useMutation({
    mutationFn: () => cancelAnalysisSession(sessionId),
    onSuccess: (session) => {
      void queryClient.setQueryData(["analysis-session", session.sessionId], session);
      void queryClient.invalidateQueries({queryKey: ACTIVE_ANALYSIS_JOBS_QUERY_KEY});
      void queryClient.invalidateQueries({
        queryKey: ACTIVE_ANALYSIS_HISTORY_QUERY_KEY,
      });
      void queryClient.invalidateQueries({queryKey: ANALYSIS_HISTORY_QUERY_KEY});
      toaster.add({
        name: `analysis-cancel-success-${session.sessionId}`,
        title: "Анализ отменён",
        content: "Sova остановит выполнение на ближайшей безопасной точке.",
        theme: "warning",
      });
    },
    onError: (error: unknown) => {
      toaster.add({
        name: "analysis-cancel-error",
        title: "Не удалось отменить анализ",
        content: resolveErrorMessage(
          error,
          "Попробуйте повторить отмену через несколько секунд.",
        ),
        theme: "danger",
      });
    },
  });

  const onRetry = (): void => {
    void query.refetch();
  };

  useEffect(() => {
    latestSequence.current = 0;
    setEvents([]);
    setSearchValue("");
    setStatusFilter(ANALYSIS_PROGRESS_STATUS_FILTER_ALL);
    setStageFilter(ANALYSIS_PROGRESS_STAGE_FILTER_ALL);
  }, [sessionId]);

  const shouldStreamProgress =
    Boolean(sessionId) &&
    (!query.data || !isTerminalSessionStatus(query.data.status));

  useEffect(() => {
    if (!shouldStreamProgress) {
      return undefined;
    }

    return subscribeToAnalysisProgress({
      sessionId,
      afterSequence: latestSequence.current,
      onEvent: (event) => {
        latestSequence.current = Math.max(
          latestSequence.current,
          event.sequence,
        );

        setEvents((current) => mergeProgressEvent(current, event));
      },
      onStateChange: () => undefined,
    });
  }, [sessionId, shouldStreamProgress]);

  const listingEvents = useMemo(
    () => getProgressEventsForListing(events),
    [events],
  );

  const filteredEvents = useMemo(
    () =>
      filterProgressEvents({
        events: listingEvents,
        searchValue,
        statusFilter,
        stageFilter,
      }),
    [listingEvents, searchValue, stageFilter, statusFilter],
  );

  if (query.isLoading) {
    return {
      isLoading: true,
      errorMessage: null,
      headerProps: null,
      listingProps: null,
      scopeProgressProps: null,
      topbarProgressProps: null,
      topbarOverflowActionsProps: null,
      onRetry,
    };
  }

  if (query.isError || !query.data) {
    return {
      isLoading: false,
      errorMessage: resolveErrorMessage(
        query.error,
        ANALYSIS_SESSION_SCREEN_COPY.loadErrorFallback,
      ),
      headerProps: null,
      listingProps: null,
      scopeProgressProps: null,
      topbarProgressProps: null,
      topbarOverflowActionsProps: null,
      onRetry,
    };
  }

  const session = query.data;
  const canCancel =
    session.status === "created" || session.status === "running";
  const sessionActions = getAnalysisSessionActions(session);
  const scopeProgress = buildAnalysisScopeProgress(
    events,
    session.status,
    session.request.documentationBindings,
    session.result?.scopes ?? [],
  );
  const progressValue = getSessionProgressValue(
    session.stage,
    session.status,
    scopeProgress,
  );
  const primaryScope =
    scopeProgress[0] ?? buildInitialPrimaryScope(session.request.trackerReferences[0]);
  const wikiUrl = resolveWikiPublicationUrl(session.result);
  const tmsTestPlanUrl = getResultCasesUrl(session.sessionId, session.result);
  const openWiki = (): void => {
    const safeWikiUrl = sanitizeExternalHref(wikiUrl);
    if (!safeWikiUrl) return;
    window.open(safeWikiUrl, "_blank", "noopener,noreferrer");
  };
  const openCases = (): void => { window.open(tmsTestPlanUrl, "_blank", "noopener,noreferrer"); };
  const downloadReviewReport = (): void => {
    if (!sessionActions.canOpenReview) return;

    void downloadAnalysisReviewReport(session.sessionId).catch((error: unknown) => {
      toaster.add({
        name: `analysis-review-report-download-error-${session.sessionId}`,
        title: "PDF не скачался",
        content: resolveErrorMessage(error, "Попробуйте повторить скачивание."),
        theme: "danger",
      });
    });
  };

  return {
    isLoading: false,
    errorMessage: null,
    headerProps: {
      sessionId: session.sessionId,
      primaryScope,
      canOpenCases: sessionActions.canOpenCases,
      canOpenReview: sessionActions.canOpenReview,
      onOpenCases: openCases,
      onOpenReview: () => navigate(`/analysis/${session.sessionId}/review`),
    },
    scopeProgressProps: {
      scopes: scopeProgress,
    },
    listingProps: {
      events: filteredEvents,
      totalEventsCount: listingEvents.length,
      visibleEventsCount: filteredEvents.length,
      searchValue,
      statusFilter,
      stageFilter,
      onSearchValueChange: setSearchValue,
      onStatusFilterChange: setStatusFilter,
      onStageFilterChange: setStageFilter,
    },
    topbarProgressProps: {
      progressValue,
      progressTheme: ANALYSIS_SESSION_PROGRESS_THEME[session.status],
      isProgressLoading:
        session.status === "created" || session.status === "running",
      canOpenReview: sessionActions.canOpenReview,
      canDownloadReviewReport: sessionActions.canOpenReview,
      canOpenCases: sessionActions.canOpenCases,
      wikiUrl,
      trackerKey: primaryScope?.trackerKey ?? null,
      onOpenReview: () => navigate(`/analysis/${session.sessionId}/review`),
      onDownloadReviewReport: downloadReviewReport,
      onOpenCases: openCases,
      onOpenWiki: openWiki,
      canRetry: retry.canRetry,
      retryOptions: retry.retryOptions,
      isRetryPending: retry.isRetryPending,
      onRetryAll: retry.onRetryAll,
      onRetryReference: retry.onRetryReference,
    },
    topbarOverflowActionsProps: {
      canCancel,
      isCancelPending: cancelMutation.isPending,
      onCancel: () => {
        if (!canCancel || cancelMutation.isPending) return;
        cancelMutation.mutate();
      },
    },
    onRetry,
  };
}

function buildInitialPrimaryScope(
  reference:
    | {
        reference: string;
      }
    | undefined,
): AnalysisScopeProgressItem | null {
  const trackerReference = reference?.reference.trim();
  if (!trackerReference) return null;

  return {
    scopeId: "initial",
    scopeIndex: 1,
    scopesTotal: 1,
    trackerKey: resolveTrackerKey(trackerReference),
    trackerReference,
    trackerTitle: null,
    documentationCount: 0,
    documentationLinks: [],
    status: "running",
  };
}

function resolveTrackerKey(reference: string): string {
  try {
    const url = new URL(reference);
    const tail = url.pathname.replace(/\/+$/, "").split("/").filter(Boolean).pop();
    if (tail) return tail.toUpperCase();
  } catch {
    // Plain tracker keys are the common local input format.
  }

  return reference.replace(/^tracker:/i, "").trim().toUpperCase();
}

function resolveWikiPublicationUrl(
  result: AnalysisResultArtifact | null,
): string | null {
  const rootSummaryUrl = result?.requirementsReview?.taskSummaryPage?.url;
  if (rootSummaryUrl) return rootSummaryUrl;

  const rootUrl = result?.documentation?.wikiPublication.url;
  if (rootUrl) return rootUrl;

  for (const scope of result?.scopes ?? []) {
    const scopeSummaryUrl = scope.requirementsReview?.taskSummaryPage?.url;
    if (scopeSummaryUrl) return scopeSummaryUrl;

    const scopeUrl = scope.documentation?.wikiPublication.url;
    if (scopeUrl) return scopeUrl;
  }

  return null;
}
