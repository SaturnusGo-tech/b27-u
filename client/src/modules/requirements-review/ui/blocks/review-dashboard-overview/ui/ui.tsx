import {Text} from "@gravity-ui/uikit";

import "@/modules/requirements-review/styles/review-dashboard-overview-shell/review-dashboard-overview-shell.css";
import "@/modules/requirements-review/styles/review-dashboard-overview-content/review-dashboard-overview-content.css";
import "@/modules/requirements-review/styles/review-dashboard-overview-responsive/review-dashboard-overview-responsive.css";
import type {RequirementsTaskSummaryPage} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import {ReviewDashboardMetricStrip} from "@/modules/requirements-review/ui/items/review-dashboard-metric-strip";
import {ReviewDashboardSeveritySummary} from "@/modules/requirements-review/ui/items/review-dashboard-severity-summary";
import {ReviewDashboardSourceSummary} from "@/modules/requirements-review/ui/items/review-dashboard-source-summary";
import wikiLogo from "@/shared/assets/icons/document.svg";
import {sanitizeExternalHref} from "@/shared/security/url/safe-url";

import {REVIEW_DASHBOARD_OVERVIEW_COPY} from "../constants/constants";
import type {ReviewDashboardOverviewProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Dashboard Overview` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewDashboardOverview(props: ReviewDashboardOverviewProps) {
  const taskSummaryPage = props.dashboard.taskSummaryPage;

  return (
    <section className="review-dashboard-overview">
      <header className="review-dashboard-overview__header">
        <div className="review-dashboard-overview__copy">
          <Text
            as="h2"
            variant="subheader-2"
            className="review-dashboard-overview__title"
          >
            {REVIEW_DASHBOARD_OVERVIEW_COPY.summaryTitle}
          </Text>

          <div className="review-dashboard-overview__wiki-links">
            {renderTaskSummaryPage(taskSummaryPage)}
            {renderWikiDocumentationLink(props.wikiDocumentationUrl)}
          </div>
        </div>

        <ReviewDashboardSourceSummary sources={props.dashboard.sources} />
      </header>

      <ReviewDashboardMetricStrip
        totals={props.dashboard.totals}
        sources={props.dashboard.sources}
      />

      <ReviewDashboardSeveritySummary severity={props.dashboard.severity} />
    </section>
  );
}

function renderTaskSummaryPage(page: RequirementsTaskSummaryPage | null) {
  const safeUrl = sanitizeExternalHref(page?.url);

  if (safeUrl) {
    return (
      <a
        className="review-dashboard-overview__task-summary-page"
        href={safeUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          className="review-dashboard-overview__task-summary-page-logo"
          src={wikiLogo}
          alt=""
        />

        <span className="review-dashboard-overview__task-summary-page-copy">
          <span className="review-dashboard-overview__task-summary-page-title">
            {REVIEW_DASHBOARD_OVERVIEW_COPY.taskSummaryWikiOpenLabel}
          </span>
        </span>
      </a>
    );
  }

  if (
    !page ||
    page.status === "not_requested" ||
    page.status === "skipped" ||
    page.status === "blocked_by_policy"
  ) {
    return (
      <span className="review-dashboard-overview__task-summary-page-error">
        {REVIEW_DASHBOARD_OVERVIEW_COPY.taskSummaryWikiMissingLabel}
      </span>
    );
  }

  return (
    <span className="review-dashboard-overview__task-summary-page-error">
      <img
        className="review-dashboard-overview__task-summary-page-logo"
        src={wikiLogo}
        alt=""
      />
      {page.safeMessage ??
        REVIEW_DASHBOARD_OVERVIEW_COPY.taskSummaryWikiStatusFailed}
    </span>
  );
}

function renderWikiDocumentationLink(url: string | null) {
  const safeUrl = sanitizeExternalHref(url);
  if (!safeUrl) return null;

  return (
    <a
      className="review-dashboard-overview__wiki-documentation-link"
      href={safeUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        className="review-dashboard-overview__wiki-documentation-logo"
        src={wikiLogo}
        alt=""
      />
      <span className="review-dashboard-overview__wiki-documentation-copy">
        <span className="review-dashboard-overview__wiki-documentation-title">
          {REVIEW_DASHBOARD_OVERVIEW_COPY.wikiDocumentationOpenLabel}
        </span>
        <span className="review-dashboard-overview__wiki-documentation-description">
          {REVIEW_DASHBOARD_OVERVIEW_COPY.wikiDocumentationDescription}
        </span>
      </span>
    </a>
  );
}
