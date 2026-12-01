import {Xmark} from "@gravity-ui/icons";
import {Button, Icon, Text} from "@gravity-ui/uikit";

import {REQUIREMENTS_REVIEW_SCREEN_COPY} from "@/modules/requirements-review/constants/requirements-review-screen-copy/requirements-review-screen-copy.constants";

import type {RequirementsReviewDrawerHeaderProps} from "../types/types";

/**
 * Рендерит UI-блок `Requirements Review Drawer Header` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function RequirementsReviewDrawerHeader(
  props: RequirementsReviewDrawerHeaderProps,
) {
  const eyebrow =
    props.detail.kind === "question"
      ? REQUIREMENTS_REVIEW_SCREEN_COPY.questionDrawerTitle
      : props.detail.kind === "zone"
        ? REQUIREMENTS_REVIEW_SCREEN_COPY.zoneDrawerTitle
        : REQUIREMENTS_REVIEW_SCREEN_COPY.sectionDrawerTitle;

  const title =
    props.detail.kind === "question"
      ? props.detail.question.question
      : props.detail.kind === "zone"
        ? props.detail.zone.title
        : props.detail.section.title;

  return (
    <header className="requirements-review-drawer__header">
      <div className="requirements-review-drawer__header-copy">
        <Text
          as="p"
          variant="body-1"
          color="secondary"
          className="requirements-review-drawer__eyebrow"
        >
          {eyebrow}
        </Text>

        <Text
          as="h2"
          variant="subheader-2"
          className="requirements-review-drawer__title"
        >
          {title}
        </Text>
      </div>

      <Button
        view="flat"
        size="l"
        aria-label={REQUIREMENTS_REVIEW_SCREEN_COPY.drawerCloseButton}
        onClick={props.onClose}
      >
        <Icon data={Xmark} size={18} />
      </Button>
    </header>
  );
}
