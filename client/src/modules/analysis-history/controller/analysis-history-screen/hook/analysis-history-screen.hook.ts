import {useInfiniteQuery} from "@tanstack/react-query";
import {useLocation} from "wouter";

import {ANALYSIS_HISTORY_SCREEN_COPY} from "@/modules/analysis-history/constants";
import {getAnalysisHistoryPage} from "@/modules/analysis-history/repository";
import {
  createAnalysisHistoryEntryPath,
  sortPinnedAnalysisHistoryItems,
} from "@/modules/analysis-history/service";
import {resolveErrorMessage} from "@/shared/service/error-message/error-message.service";

import type {UseAnalysisHistoryScreenControllerResult} from "../types/analysis-history-screen.types";

/**
 * Собирает состояние, запросы и обработчики для экрана истории анализов.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function useAnalysisHistoryScreenController(): UseAnalysisHistoryScreenControllerResult {
  const [, navigate] = useLocation();

  const query = useInfiniteQuery({
    queryKey: ["analysis-history"],
    initialPageParam: null as string | null,
    queryFn: ({pageParam}) => getAnalysisHistoryPage({cursor: pageParam}),
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
  });

  const items = sortPinnedAnalysisHistoryItems(
    query.data?.pages.flatMap((page) => page.items) ?? [],
  );

  if (query.isLoading) {
    return {
      isLoading: true,
      errorMessage: null,
      contentProps: null,
      onRetry: () => void query.refetch(),
    };
  }

  if (query.isError) {
    return {
      isLoading: false,
      errorMessage: resolveErrorMessage(
        query.error,
        ANALYSIS_HISTORY_SCREEN_COPY.loadErrorFallback,
      ),
      contentProps: null,
      onRetry: () => void query.refetch(),
    };
  }

  return {
    isLoading: false,
    errorMessage: null,
    contentProps: {
      items,
      hasNextPage: Boolean(query.hasNextPage),
      isFetchingNextPage: query.isFetchingNextPage,
      onOpenEntry: (item) => {
        const entryPath = createAnalysisHistoryEntryPath(item);

        if (entryPath.startsWith("http://") || entryPath.startsWith("https://")) {
          window.location.assign(entryPath);
          return;
        }

        navigate(entryPath);
      },
      onLoadMore: () => void query.fetchNextPage(),
    },
    onRetry: () => void query.refetch(),
  };
}
