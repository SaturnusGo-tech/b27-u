import {ChevronDown, ChevronRight} from "@gravity-ui/icons";
import {Button, Icon, Popup, Text} from "@gravity-ui/uikit";
import {useState} from "react";

import "@/modules/requirements-review/styles/requirements-review-topbar-actions/requirements-review-topbar-actions.css";
import {REQUIREMENTS_REVIEW_HEADER_COPY} from "@/modules/requirements-review/ui/blocks/requirements-review-header";
import tmsLogo from "@/shared/assets/icons/test-cases.svg";
import wikiLogo from "@/shared/assets/icons/document.svg";

import type {
  RequirementsReviewPinActionProps,
  RequirementsReviewTopbarActionsProps,
  RequirementsReviewTopIssuesActionProps,
} from "../types/types";

type RequirementsReviewDestinationKind = "cases" | "wiki";
type RequirementsReviewDestination = Readonly<{
  kind: RequirementsReviewDestinationKind;
  title: string;
  subtitle: string;
  iconSrc: string;
  onClick: () => void;
}>;

/**
 * Рендерит кнопку закрепления анализа рядом с текущим пунктом breadcrumb.
 */
export function RequirementsReviewPinAction(
  props: RequirementsReviewPinActionProps,
) {
  return (
    <Button
      view="flat"
      size="m"
      aria-label={
        props.isPinned
          ? "Убрать задачу из избранного"
          : "Добавить задачу в избранное"
      }
      aria-pressed={props.isPinned}
      title={
        props.isPinned
          ? "Убрать из избранного"
          : "Добавить в избранное"
      }
      className={
        props.isPinned
          ? "requirements-review-topbar-actions__pin requirements-review-topbar-actions__pin--active"
          : "requirements-review-topbar-actions__pin"
      }
      onClick={props.onTogglePinned}
    >
      <span aria-hidden="true">{props.isPinned ? "★" : "☆"}</span>
    </Button>
  );
}

/**
 * Рендерит кнопку «Главное» в правой части глобального topbar.
 * Переключает дашборд между всеми замечаниями и отобранными LLM.
 */
export function RequirementsReviewTopIssuesAction(
  props: RequirementsReviewTopIssuesActionProps,
) {
  return (
    <button
      type="button"
      className={
        props.isActive
          ? "requirements-review-topbar-actions__top-issues requirements-review-topbar-actions__top-issues--active"
          : "requirements-review-topbar-actions__top-issues"
      }
      aria-pressed={props.isActive}
      title={
        props.isActive
          ? REQUIREMENTS_REVIEW_HEADER_COPY.topIssuesButtonActiveTitle
          : REQUIREMENTS_REVIEW_HEADER_COPY.topIssuesButtonLabel
      }
      onClick={props.onToggle}
    >
      {REQUIREMENTS_REVIEW_HEADER_COPY.topIssuesButtonLabel}
    </button>
  );
}

/**
 * Рендерит действия review требований в правой части глобального topbar.
 */
export function RequirementsReviewTopbarActions(
  props: RequirementsReviewTopbarActionsProps,
) {
  const [anchorElement, setAnchorElement] = useState<HTMLButtonElement | null>(null);
  const destinations = resolveDestinations(props);

  if (destinations.length === 0) return null;

  const closePopup = (): void => {
    setAnchorElement(null);
  };
  const openDestination = (destination: RequirementsReviewDestination): void => {
    closePopup();
    destination.onClick();
  };

  return (
    <div className="requirements-review-topbar-actions">
      <Button
        view="action"
        size="m"
        className="requirements-review-topbar-actions__button"
        onClick={(event) => {
          setAnchorElement((current) => (current ? null : event.currentTarget));
        }}
      >
        <span className="requirements-review-topbar-actions__button-label">
          {REQUIREMENTS_REVIEW_HEADER_COPY.openDestinationButton}
        </span>
        <Icon
          data={ChevronDown}
          size={16}
          className="requirements-review-topbar-actions__button-chevron"
        />
      </Button>

      <Popup
        open={anchorElement !== null}
        anchorElement={anchorElement}
        placement={["bottom-end", "bottom-start"]}
        strategy="fixed"
        hasArrow
        className="requirements-review-topbar-actions__popup"
        onOpenChange={(open) => {
          if (!open) closePopup();
        }}
      >
        <div className="requirements-review-topbar-actions__menu">
          <Text
            as="strong"
            variant="subheader-1"
            className="requirements-review-topbar-actions__menu-title"
          >
            {REQUIREMENTS_REVIEW_HEADER_COPY.openDestinationPopupTitle}
          </Text>

          <div className="requirements-review-topbar-actions__menu-list">
            {destinations.map((destination) => (
              <button
                key={destination.kind}
                type="button"
                className="requirements-review-topbar-actions__menu-item"
                onClick={() => openDestination(destination)}
              >
                <img
                  src={destination.iconSrc}
                  alt=""
                  className="requirements-review-topbar-actions__menu-icon"
                />
                <span className="requirements-review-topbar-actions__menu-copy">
                  <span className="requirements-review-topbar-actions__menu-name">
                    {destination.title}
                  </span>
                  <span className="requirements-review-topbar-actions__menu-subtitle">
                    {destination.subtitle}
                  </span>
                </span>
                <Icon
                  data={ChevronRight}
                  size={16}
                  className="requirements-review-topbar-actions__menu-chevron"
                />
              </button>
            ))}
          </div>
        </div>
      </Popup>
    </div>
  );
}

function resolveDestinations(
  props: RequirementsReviewTopbarActionsProps,
): readonly RequirementsReviewDestination[] {
  const trackerSuffix = props.trackerKey ? ` ${props.trackerKey}` : "";
  const destinations: RequirementsReviewDestination[] = [];

  if (props.canOpenCases) {
    destinations.push({
      kind: "cases",
      title: REQUIREMENTS_REVIEW_HEADER_COPY.openCasesDestinationTitle,
      subtitle: `${REQUIREMENTS_REVIEW_HEADER_COPY.openCasesDestinationSubtitle}${trackerSuffix}`,
      iconSrc: tmsLogo,
      onClick: props.onOpenCases,
    });
  }

  if (props.wikiUrl) {
    destinations.push({
      kind: "wiki",
      title: REQUIREMENTS_REVIEW_HEADER_COPY.openWikiDestinationTitle,
      subtitle: `${REQUIREMENTS_REVIEW_HEADER_COPY.openWikiDestinationSubtitle}${trackerSuffix}`,
      iconSrc: wikiLogo,
      onClick: props.onOpenWiki,
    });
  }

  return destinations;
}
