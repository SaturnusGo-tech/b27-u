import type {MouseEvent} from "react";
import {useCallback} from "react";
import {useLocation} from "wouter";

import {
  getAnalysisSessionId,
  isAnalysisHistoryRoute,
  isAnalysisSessionRoute,
  isCreateAnalysisRoute,
  isDocumentationLibraryRoute,
  isKnowledgeBaseRoute,
  isRequirementsReviewRoute,
  resolveApplicationPageLabel,
} from "@/app/layout/application-shell-helpers";

/**
 * Собирает состояние, запросы и обработчики для глобального application shell.
 * Инкапсулирует состояние и побочные эффекты, чтобы визуальный слой оставался декларативным.
 */
export function useApplicationShellNavigation() {
  const [location, navigate] = useLocation();

  const sessionId = getAnalysisSessionId(location);
  const pageLabel = resolveApplicationPageLabel(location);
  const isCreatePage = isCreateAnalysisRoute(location);
  const isAnalysisHistoryPage = isAnalysisHistoryRoute(location);
  const isAnalysisSessionPage = isAnalysisSessionRoute(location);
  const isRequirementsReviewPage = isRequirementsReviewRoute(location);
  const isDocumentationLibraryPage = isDocumentationLibraryRoute(location);
  const isKnowledgeBasePage = isKnowledgeBaseRoute(location);

  const handleLogoClick = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      event.preventDefault();
      navigate("/");
    },
    [navigate],
  );

  return {
    location,
    navigate,
    sessionId,
    pageLabel,
    isCreatePage,
    isAnalysisHistoryPage,
    isAnalysisSessionPage,
    isRequirementsReviewPage,
    isDocumentationLibraryPage,
    isKnowledgeBasePage,
    handleLogoClick,
  };
}
