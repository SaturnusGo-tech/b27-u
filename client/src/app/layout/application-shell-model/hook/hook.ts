import {useQuery} from "@tanstack/react-query";
import {useState} from "react";

import {useApplicationShellNavigation} from "@/app/layout/application-shell-navigation";
import {useApplicationShellSettings} from "@/app/layout/application-shell-settings";
import {getAnalysisHistoryPage} from "@/modules/analysis-history/repository/analysis-history/analysis-history.repository";

const ACTIVE_ANALYSIS_HISTORY_QUERY_KEY = ["analysis-history-active-state"] as const;
const ACTIVE_ANALYSIS_HISTORY_STALE_TIME_MS = 5_000;
const ACTIVE_ANALYSIS_HISTORY_REFETCH_INTERVAL_MS = 10_000;

/**
 * Собирает состояние, запросы и обработчики для глобального application shell.
 * Инкапсулирует состояние и побочные эффекты, чтобы визуальный слой оставался декларативным.
 */
export function useApplicationShellModel() {
  const [compact, setCompact] = useState(false);

  const navigation = useApplicationShellNavigation();
  const settings = useApplicationShellSettings({
    isCreatePage: navigation.isCreatePage,
  });

  const activeAnalysisQuery = useQuery({
    queryKey: ACTIVE_ANALYSIS_HISTORY_QUERY_KEY,
    queryFn: () => getAnalysisHistoryPage({cursor: null}),
    staleTime: ACTIVE_ANALYSIS_HISTORY_STALE_TIME_MS,
    refetchInterval: ACTIVE_ANALYSIS_HISTORY_REFETCH_INTERVAL_MS,
    refetchOnWindowFocus: true,
  });

  const hasActiveAnalysis =
    activeAnalysisQuery.data?.items.some(
      (item) => item.status === "created" || item.status === "running",
    ) ?? false;

  return {
    compact,
    setCompact,
    hasActiveAnalysis,
    ...navigation,
    ...settings,
  };
}
