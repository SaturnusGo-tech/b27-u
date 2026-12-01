import {REVIEW_SEVERITY_LABELS} from "@/modules/requirements-review/constants";

import {REVIEW_DRAWER_SEVERITY_ORDER} from "../constants/constants";
import type {ReviewDrawerSeverityListProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Drawer Severity List` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewDrawerSeverityList(
  props: ReviewDrawerSeverityListProps,
) {
  return (
    <div className="requirements-review-drawer__severity-list">
      {REVIEW_DRAWER_SEVERITY_ORDER.map((severity) => (
        <div
          className={`requirements-review-drawer__severity-item requirements-review-drawer__severity-item--${severity}`}
          key={severity}
        >
          <span className="requirements-review-drawer__severity-dot" />

          <span className="requirements-review-drawer__severity-label">
            {REVIEW_SEVERITY_LABELS[severity]}
          </span>

          <strong className="requirements-review-drawer__severity-value">
            {props.severity[severity]}
          </strong>
        </div>
      ))}
    </div>
  );
}
