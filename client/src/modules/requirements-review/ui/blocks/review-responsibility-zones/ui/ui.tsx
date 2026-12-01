import {Text} from "@gravity-ui/uikit";

import "@/modules/requirements-review/styles/review-responsibility-zones/review-responsibility-zones.css";
import {ReviewResponsibilityZoneCard} from "@/modules/requirements-review/ui/items/review-responsibility-zone-card";

import {REVIEW_RESPONSIBILITY_ZONES_COPY} from "../constants/constants";
import type {ReviewResponsibilityZonesProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Responsibility Zones` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewResponsibilityZones(
  props: ReviewResponsibilityZonesProps,
) {
  return (
    <section className="review-responsibility-zones">
      <header className="review-responsibility-zones__header">
        <div className="review-responsibility-zones__copy">
          <Text
            as="h2"
            variant="subheader-2"
            className="review-responsibility-zones__title"
          >
            {REVIEW_RESPONSIBILITY_ZONES_COPY.title}
          </Text>

          <Text
            as="p"
            variant="body-1"
            color="secondary"
            className="review-responsibility-zones__description"
          >
            {REVIEW_RESPONSIBILITY_ZONES_COPY.description}
          </Text>
        </div>

        <span className="review-responsibility-zones__count">
          {props.zones.length}
        </span>
      </header>

      <div className="review-responsibility-zones__list">
        {props.zones.map((zone) => (
          <ReviewResponsibilityZoneCard
            key={zone.key}
            zone={zone}
            onOpenDetails={props.onOpenZoneDetails}
          />
        ))}
      </div>
    </section>
  );
}
