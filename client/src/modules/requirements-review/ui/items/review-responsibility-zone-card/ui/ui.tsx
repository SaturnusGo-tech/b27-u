import type {CSSProperties} from "react";

import "@/modules/requirements-review/styles/review-responsibility-zone-card/review-responsibility-zone-card.css";

import {REVIEW_RESPONSIBILITY_ZONE_CARD_COPY} from "../constants/constants";
import type {ReviewResponsibilityZoneCardProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Responsibility Zone Card` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewResponsibilityZoneCard(
  props: ReviewResponsibilityZoneCardProps,
) {
  const priorityLoadStyle = {
    "--review-zone-priority-share": `${props.zone.highPriorityShare}%`,
  } as CSSProperties;

  return (
    <button
      type="button"
      className="review-responsibility-zone-row"
      onClick={() => props.onOpenDetails(props.zone)}
    >
      <span className="review-responsibility-zone-row__main">
        <span className="review-responsibility-zone-row__eyebrow">
          {props.zone.eyebrow}
        </span>

        <strong className="review-responsibility-zone-row__title">
          {props.zone.title}
        </strong>

        <span className="review-responsibility-zone-row__description">
          {props.zone.description}
        </span>
      </span>

      <span className="review-responsibility-zone-row__load">
        <span className="review-responsibility-zone-row__load-header">
          <span className="review-responsibility-zone-row__load-label">
            {REVIEW_RESPONSIBILITY_ZONE_CARD_COPY.highPriorityLabel}
          </span>

          <strong className="review-responsibility-zone-row__load-value">
            {props.zone.highPriorityShare}%
          </strong>
        </span>

        <span className="review-responsibility-zone-row__load-track">
          <span
            className="review-responsibility-zone-row__load-fill"
            style={priorityLoadStyle}
          />
        </span>
      </span>

      <span className="review-responsibility-zone-row__stats">
        <span className="review-responsibility-zone-row__stat">
          <strong>{props.zone.severity.total}</strong>
          <small>{REVIEW_RESPONSIBILITY_ZONE_CARD_COPY.findingsLabel}</small>
        </span>

        <span className="review-responsibility-zone-row__stat review-responsibility-zone-row__stat_high">
          <strong>{props.zone.severity.highPriority}</strong>
          <small>{REVIEW_RESPONSIBILITY_ZONE_CARD_COPY.highPriorityShortLabel}</small>
        </span>

        <span className="review-responsibility-zone-row__stat">
          <strong>{props.zone.sections.length}</strong>
          <small>{REVIEW_RESPONSIBILITY_ZONE_CARD_COPY.sectionsLabel}</small>
        </span>
      </span>

      <span
        className="review-responsibility-zone-row__chevron"
        aria-hidden="true"
      />
    </button>
  );
}
