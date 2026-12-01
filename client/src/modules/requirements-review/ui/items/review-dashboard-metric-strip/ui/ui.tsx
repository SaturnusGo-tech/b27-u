import {REVIEW_DASHBOARD_OVERVIEW_COPY} from "@/modules/requirements-review/ui/blocks/review-dashboard-overview";

import type {ReviewDashboardMetricStripProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Dashboard Metric Strip` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewDashboardMetricStrip(
  props: ReviewDashboardMetricStripProps,
) {
  return (
    <div className="review-dashboard-overview__metric-strip" role="list">
      <div className="review-dashboard-overview__metric" role="listitem">
        <span className="review-dashboard-overview__metric-copy">
          <span className="review-dashboard-overview__metric-label">
            {REVIEW_DASHBOARD_OVERVIEW_COPY.totalFindingsLabel}
          </span>

          <span className="review-dashboard-overview__metric-caption">
            {REVIEW_DASHBOARD_OVERVIEW_COPY.totalFindingsCaption}
          </span>
        </span>

        <strong className="review-dashboard-overview__metric-value">
          {props.totals.findingsCount}
        </strong>
      </div>

      <div className="review-dashboard-overview__metric" role="listitem">
        <span className="review-dashboard-overview__metric-copy">
          <span className="review-dashboard-overview__metric-label">
            {REVIEW_DASHBOARD_OVERVIEW_COPY.highPriorityLabel}
          </span>

          <span className="review-dashboard-overview__metric-caption">
            {REVIEW_DASHBOARD_OVERVIEW_COPY.highPriorityCaption}
          </span>
        </span>

        <strong className="review-dashboard-overview__metric-value">
          {props.totals.highPriorityFindingsCount}
        </strong>
      </div>

      <div className="review-dashboard-overview__metric" role="listitem">
        <span className="review-dashboard-overview__metric-copy">
          <span className="review-dashboard-overview__metric-label">
            {REVIEW_DASHBOARD_OVERVIEW_COPY.questionsLabel}
          </span>

          <span className="review-dashboard-overview__metric-caption">
            {REVIEW_DASHBOARD_OVERVIEW_COPY.questionsCaption}
          </span>
        </span>

        <strong className="review-dashboard-overview__metric-value">
          {props.totals.questionsCount}
        </strong>
      </div>

      <div className="review-dashboard-overview__metric" role="listitem">
        <span className="review-dashboard-overview__metric-copy">
          <span className="review-dashboard-overview__metric-label">
            {REVIEW_DASHBOARD_OVERVIEW_COPY.usedSourcesLabel}
          </span>

          <span className="review-dashboard-overview__metric-caption">
            {REVIEW_DASHBOARD_OVERVIEW_COPY.usedSourcesCaption}
          </span>
        </span>

        <strong className="review-dashboard-overview__metric-value">
          {props.sources.usedSourcesCount}
        </strong>
      </div>
    </div>
  );
}
