import {Text} from "@gravity-ui/uikit";

import "@/modules/requirements-review/styles/requirements-review-header/requirements-review-header.css";

import {REQUIREMENTS_REVIEW_HEADER_COPY} from "../constants/constants";
import type {RequirementsReviewHeaderProps} from "../types/types";

/**
 * Рендерит UI-блок `Requirements Review Header` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function RequirementsReviewHeader(
  props: RequirementsReviewHeaderProps,
) {
  return (
    <header className="requirements-review-header">
      <div className="requirements-review-header__copy">
        <Text
          as="h1"
          variant="display-1"
          className="requirements-review-header__title"
        >
          {REQUIREMENTS_REVIEW_HEADER_COPY.title}
        </Text>

        <Text
          as="p"
          variant="body-1"
          color="secondary"
          className="requirements-review-header__description"
        >
          {REQUIREMENTS_REVIEW_HEADER_COPY.description}
        </Text>

        <Text
          as="span"
          variant="caption-2"
          color="secondary"
          className="requirements-review-header__generated-at"
        >
          {REQUIREMENTS_REVIEW_HEADER_COPY.generatedPrefix}:{" "}
          {props.generatedAtLabel}
        </Text>
      </div>
    </header>
  );
}
