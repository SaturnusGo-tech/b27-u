import {Link, Text} from "@gravity-ui/uikit";
import {Fragment} from "react";
import {useLocation} from "wouter";

import {
  APPLICATION_SHELL_IDS,
} from "@/app/layout/application-shell-config";
import {getAnalysisSessionId} from "@/app/layout/application-shell-helpers";
import {AnalysisActiveBuildsIndicator} from "@/modules/analysis-session/ui/items/analysis-active-builds-indicator";
import {AnalysisVisualTraceControl} from "@/modules/analysis-visual-trace";
import {buildApplicationShellBreadcrumbItems} from "../helpers/helpers";
import type {ApplicationShellTopbarProps} from "../types/types";

/**
 * Рендерит UI-блок `Application Shell Topbar` в составе глобального application shell.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ApplicationShellTopbar({
  pageLabel,
  isCreatePage,
  isAnalysisHistoryPage,
  isAnalysisSessionPage,
  isRequirementsReviewPage,
  isDocumentationLibraryPage,
  isKnowledgeBasePage,
  labels,
  children,
}: ApplicationShellTopbarProps) {
  const [location] = useLocation();
  const sessionId = getAnalysisSessionId(location);

  const contentClassName = isCreatePage
    ? "sova-shell__content sova-shell__content--home"
    : isRequirementsReviewPage
      ? "sova-shell__content sova-shell__content--requirements-review"
      : "sova-shell__content";

  const breadcrumbItems = buildApplicationShellBreadcrumbItems({
    pageLabel,
    sessionId: sessionId ?? null,
    isCreatePage,
    isAnalysisHistoryPage,
    isAnalysisSessionPage,
    isRequirementsReviewPage,
    isDocumentationLibraryPage,
    isKnowledgeBasePage,
    labels,
  });

  return (
    <div className="sova-shell__workspace">
      <header className="sova-shell__topbar">
        <nav
          className="sova-shell__breadcrumbs"
          aria-label={labels.breadcrumbsAriaLabel}
        >
          <ol className="sova-shell__breadcrumbs-list">
            {breadcrumbItems.map((item, index) => (
              <Fragment key={item.id}>
                <li className="sova-shell__breadcrumbs-item">
                  {item.href && !item.isCurrent ? (
                    <Link
                      href={item.href}
                      view="primary"
                      className="sova-shell__breadcrumbs-link"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <>
                      <Text
                        as="span"
                        variant="body-1"
                        className="sova-shell__breadcrumbs-current"
                      >
                        {item.label}
                      </Text>

                      {isRequirementsReviewPage && item.id === "requirements-review" ? (
                        <span
                          id={APPLICATION_SHELL_IDS.requirementsReviewPinSlot}
                          className="sova-shell__breadcrumbs-inline-slot"
                        />
                      ) : null}
                    </>
                  )}
                </li>

                {index < breadcrumbItems.length - 1 ? (
                  <li
                    className="sova-shell__breadcrumbs-separator"
                    aria-hidden="true"
                  >
                    /
                  </li>
                ) : null}
              </Fragment>
            ))}
          </ol>
        </nav>

        <div className="sova-shell__topbar-actions">
          {isCreatePage ? <AnalysisActiveBuildsIndicator /> : null}

          {isCreatePage ? (
            <div
              id={APPLICATION_SHELL_IDS.analysisSubmitSlot}
              className="sova-shell__analysis-submit-slot"
            />
          ) : null}

          {isAnalysisSessionPage ? (
            <div
              id={APPLICATION_SHELL_IDS.analysisSessionProgressSlot}
              className="sova-shell__analysis-session-progress-slot"
            />
          ) : null}

          {isRequirementsReviewPage ? (
            <div
              id={APPLICATION_SHELL_IDS.requirementsReviewActionsSlot}
              className="sova-shell__requirements-review-actions-slot"
            />
          ) : null}

          {isAnalysisSessionPage && sessionId ? (
            <AnalysisVisualTraceControl sessionId={sessionId} />
          ) : null}

          {isAnalysisSessionPage ? (
            <div
              id={APPLICATION_SHELL_IDS.analysisSessionOverflowSlot}
              className="sova-shell__analysis-session-overflow-slot"
            />
          ) : null}
        </div>
      </header>

      <main className={contentClassName}>
        <div key={location} className="sova-shell__content-transition">
          {children}
        </div>
      </main>
    </div>
  );
}
