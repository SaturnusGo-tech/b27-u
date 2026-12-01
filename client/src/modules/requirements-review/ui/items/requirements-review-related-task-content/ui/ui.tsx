import {FileText} from "@gravity-ui/icons";
import {Icon, Text} from "@gravity-ui/uikit";

import type {RequirementsReviewRelatedTaskContentProps} from "../types/types";

/**
 * Рендерит UI-блок `Requirements Review Related Task Content` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function RequirementsReviewRelatedTaskContent(
  props: RequirementsReviewRelatedTaskContentProps,
) {
  return (
    <>
      {props.trackerBrandAsset ? (
        <img
          alt=""
          aria-hidden="true"
          src={props.trackerBrandAsset}
          className="requirements-review-scope-switcher__related-task-logo"
        />
      ) : (
        <Icon
          data={FileText}
          size={22}
          className="requirements-review-scope-switcher__related-task-fallback-icon"
        />
      )}

      <span className="requirements-review-scope-switcher__related-task-copy">
        <Text
          as="span"
          variant="body-2"
          className="requirements-review-scope-switcher__related-task-key"
        >
          {props.taskKey}
        </Text>

        <Text
          as="span"
          variant="caption-2"
          color="secondary"
          className="requirements-review-scope-switcher__related-task-title"
        >
          {props.taskTitle}
        </Text>
      </span>

      {props.withChevron ? (
        <span
          aria-hidden="true"
          className="requirements-review-scope-switcher__related-task-chevron"
        />
      ) : null}
    </>
  );
}
