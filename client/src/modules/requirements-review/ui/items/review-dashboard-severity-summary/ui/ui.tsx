import {REVIEW_DASHBOARD_OVERVIEW_COPY} from "@/modules/requirements-review/ui/blocks/review-dashboard-overview";

import {REVIEW_DASHBOARD_OVERVIEW_SEVERITY_ITEMS} from "../constants/constants";
import type {ReviewDashboardSeveritySummaryProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Dashboard Severity Summary` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewDashboardSeveritySummary(
  props: ReviewDashboardSeveritySummaryProps,
) {
  return (
    <div className="review-dashboard-overview__severity-list" role="list">
      {REVIEW_DASHBOARD_OVERVIEW_SEVERITY_ITEMS.map((item) => (
        <div
          className={`review-dashboard-overview__severity-item review-dashboard-overview__severity-item--${item.key}`}
          key={item.key}
          role="listitem"
        >
          <span className="review-dashboard-overview__severity-mark" />

          <span className="review-dashboard-overview__severity-copy">
            <span className="review-dashboard-overview__severity-label">
              {REVIEW_DASHBOARD_OVERVIEW_COPY[item.copyKey]}
            </span>

            <strong className="review-dashboard-overview__severity-value">
              {props.severity[item.key]}
            </strong>
          </span>
        </div>
      ))}
    </div>
  );
}
