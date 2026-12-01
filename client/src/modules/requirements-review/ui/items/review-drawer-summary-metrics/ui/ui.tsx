import {REQUIREMENTS_REVIEW_SCREEN_COPY} from "@/modules/requirements-review/constants/requirements-review-screen-copy/requirements-review-screen-copy.constants";

import type {ReviewDrawerSummaryMetricsProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Drawer Summary Metrics` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewDrawerSummaryMetrics(
  props: ReviewDrawerSummaryMetricsProps,
) {
  const className = props.isZone
    ? "requirements-review-drawer__summary-metrics requirements-review-drawer__summary-metrics--zone"
    : "requirements-review-drawer__summary-metrics";

  return (
    <dl className={className}>
      <div className="requirements-review-drawer__summary-metric">
        <dt className="requirements-review-drawer__summary-metric-label">
          {REQUIREMENTS_REVIEW_SCREEN_COPY.findingsLabel}
        </dt>

        <dd className="requirements-review-drawer__summary-metric-value">
          {props.severity.total}
        </dd>
      </div>

      <div className="requirements-review-drawer__summary-metric">
        <dt className="requirements-review-drawer__summary-metric-label">
          {REQUIREMENTS_REVIEW_SCREEN_COPY.highPriorityLabel}
        </dt>

        <dd className="requirements-review-drawer__summary-metric-value">
          {props.severity.highPriority}
        </dd>
      </div>

      <div className="requirements-review-drawer__summary-metric">
        <dt className="requirements-review-drawer__summary-metric-label">
          {REQUIREMENTS_REVIEW_SCREEN_COPY.criticalLabel}
        </dt>

        <dd className="requirements-review-drawer__summary-metric-value">
          {props.severity.critical}
        </dd>
      </div>

      {props.sectionsCount === undefined ? null : (
        <div className="requirements-review-drawer__summary-metric">
          <dt className="requirements-review-drawer__summary-metric-label">
            {REQUIREMENTS_REVIEW_SCREEN_COPY.sectionsLabel}
          </dt>

          <dd className="requirements-review-drawer__summary-metric-value">
            {props.sectionsCount}
          </dd>
        </div>
      )}
    </dl>
  );
}
