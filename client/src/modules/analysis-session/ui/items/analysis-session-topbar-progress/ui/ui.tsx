import {
  ArrowRotateRight,
  ChevronDown,
  ChevronRight,
  PlayFill,
  TrashBin,
} from "@gravity-ui/icons";
import {Button, Icon, Popup, Progress, Text} from "@gravity-ui/uikit";
import {useEffect, useState} from "react";

import "@/modules/analysis-session/styles/analysis-session-topbar-progress/analysis-session-topbar-progress.css";

import sovaLogo from "@/shared/assets/brand/logo/sova.png";
import tmsLogo from "@/shared/assets/icons/test-cases.svg";
import wikiLogo from "@/shared/assets/icons/document.svg";
import {ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY} from "../constants/constants";
import type {
  AnalysisSessionTopbarOverflowActionsProps,
  AnalysisSessionTopbarProgressProps,
} from "../types/types";

type TopbarProgressView = "progress" | "progress-leaving" | "actions";
type ResultDestinationKind = "review" | "reviewPdf" | "cases" | "wiki";
type ResultDestination = Readonly<{
  kind: ResultDestinationKind;
  title: string;
  subtitle: string;
  iconSrc: string;
  onClick: () => void;
}>;
const PROGRESS_EXIT_DURATION_MS = 180;

export function AnalysisSessionTopbarProgress(props: AnalysisSessionTopbarProgressProps) {
  const destinations = resolveResultDestinations(props);
  const canRenderActions = destinations.length > 0;
  const [retryAnchorElement, setRetryAnchorElement] =
    useState<HTMLButtonElement | null>(null);
  const [destinationAnchorElement, setDestinationAnchorElement] =
    useState<HTMLButtonElement | null>(null);
  const [view, setView] = useState<TopbarProgressView>(() =>
    canRenderActions ? "actions" : "progress",
  );

  useEffect(() => {
    if (!canRenderActions) {
      setView("progress");
      return undefined;
    }
    if (view === "progress") {
      setView("progress-leaving");
      return undefined;
    }
    if (view !== "progress-leaving") return undefined;

    const timeoutId = window.setTimeout(() => {
      setView("actions");
    }, PROGRESS_EXIT_DURATION_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [canRenderActions, view]);

  const closeRetryPopup = (): void => {
    setRetryAnchorElement(null);
  };
  const closeDestinationPopup = (): void => {
    setDestinationAnchorElement(null);
  };
  const openDestination = (destination: ResultDestination): void => {
    closeDestinationPopup();
    destination.onClick();
  };
  const retryAll = (): void => {
    closeRetryPopup();
    props.onRetryAll();
  };
  const retryReference = (reference: string): void => {
    closeRetryPopup();
    props.onRetryReference(reference);
  };

  return (
    <div className={`analysis-session-topbar-progress analysis-session-topbar-progress--${view}`}>
      {view !== "actions" ? (
        <div className="analysis-session-topbar-progress__live-actions">
          <div
            aria-label={`${ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.ariaLabelPrefix}: ${props.progressValue}%`}
            className="analysis-session-topbar-progress__progress-shell"
            role="status"
          >
            <Progress
              value={props.progressValue}
              theme={props.progressTheme}
              text={`${props.progressValue}%`}
              loading={props.isProgressLoading}
              size="m"
              className="analysis-session-topbar-progress__bar"
            />
          </div>
          {props.canRetry ? (
            <Button
              view="normal"
              size="m"
              loading={props.isRetryPending}
              disabled={props.isRetryPending || props.retryOptions.length === 0}
              aria-label={ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.retryButtonAriaLabel}
              className="analysis-session-topbar-progress__retry-trigger"
              onClick={(event) => {
                setRetryAnchorElement((current) => (current ? null : event.currentTarget));
              }}
            >
              {ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.retryButton}
            </Button>
          ) : null}
        </div>
      ) : destinations.length > 0 ? (
        <div className="analysis-session-topbar-progress__actions">
          <Button
            view="normal"
            size="m"
            aria-label={ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.openDestinationButton}
            title={ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.openDestinationButton}
            className="analysis-session-topbar-progress__result-action"
            onClick={(event) => {
              setDestinationAnchorElement((current) =>
                current ? null : event.currentTarget,
              );
            }}
          >
            <span className="analysis-session-topbar-progress__result-action-label">
              {ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.openDestinationButton}
            </span>
            <Icon
              data={ChevronDown}
              size={16}
              className="analysis-session-topbar-progress__result-action-chevron"
            />
          </Button>

          <Popup
            open={destinationAnchorElement !== null}
            anchorElement={destinationAnchorElement}
            placement={["bottom-end", "bottom-start"]}
            strategy="fixed"
            hasArrow
            className="analysis-session-topbar-progress__destination-popup"
            onOpenChange={(open) => {
              if (!open) closeDestinationPopup();
            }}
          >
            <div className="analysis-session-topbar-progress__destination-menu">
              <Text
                as="strong"
                variant="subheader-1"
                className="analysis-session-topbar-progress__destination-title"
              >
                {ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.openDestinationPopupTitle}
              </Text>

              <div className="analysis-session-topbar-progress__destination-list">
                {destinations.map((destination) => (
                  <button
                    key={destination.kind}
                    type="button"
                    className="analysis-session-topbar-progress__destination-item"
                    onClick={() => openDestination(destination)}
                  >
                    <img
                      src={destination.iconSrc}
                      alt=""
                      className="analysis-session-topbar-progress__destination-icon"
                    />
                    <span className="analysis-session-topbar-progress__destination-copy">
                      <span className="analysis-session-topbar-progress__destination-name">
                        {destination.title}
                      </span>
                      <span className="analysis-session-topbar-progress__destination-subtitle">
                        {destination.subtitle}
                      </span>
                    </span>
                    <Icon
                      data={ChevronRight}
                      size={16}
                      className="analysis-session-topbar-progress__destination-chevron"
                    />
                  </button>
                ))}
              </div>
            </div>
          </Popup>
        </div>
      ) : null}
      <Popup
        open={retryAnchorElement !== null}
        anchorElement={retryAnchorElement}
        placement={["bottom-end", "bottom-start"]}
        strategy="fixed"
        hasArrow
        className="analysis-session-topbar-progress__retry-popup"
        onOpenChange={(open) => {
          if (!open) closeRetryPopup();
        }}
      >
        <div className="analysis-session-topbar-progress__retry-popup-content">
          <div className="analysis-session-topbar-progress__retry-popup-copy">
            <Text as="strong" variant="subheader-1">
              {ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.retryPopupTitle}
            </Text>
            <Text as="p" variant="body-1" color="secondary">
              {ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.retryPopupDescription}
            </Text>
          </div>
          <div className="analysis-session-topbar-progress__retry-popup-actions">
            {props.retryOptions.map((option) => (
              <Button
                key={option.reference}
                view="flat"
                size="m"
                disabled={props.isRetryPending}
                aria-label={`${ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.retryScopeButtonAriaLabelPrefix} ${option.label}`}
                className="analysis-session-topbar-progress__retry-popup-action"
                onClick={() => retryReference(option.reference)}
              >
                <span>{option.label}</span>
                <Icon data={PlayFill} size={14} className="analysis-session-topbar-progress__retry-popup-play-icon" />
              </Button>
            ))}
            <Button
              view="normal"
              size="m"
              disabled={props.isRetryPending}
              aria-label={ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.retryAllButtonAriaLabel}
              className="analysis-session-topbar-progress__retry-popup-all"
              onClick={retryAll}
            >
              <span>{ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.retryAllButton}</span>
              <Icon data={ArrowRotateRight} size={16} className="analysis-session-topbar-progress__retry-popup-retry-icon" />
            </Button>
          </div>
        </div>
      </Popup>
    </div>
  );
}

export function AnalysisSessionTopbarOverflowActions(
  props: AnalysisSessionTopbarOverflowActionsProps,
) {
  const [anchorElement, setAnchorElement] = useState<HTMLButtonElement | null>(null);

  if (!props.canCancel) return null;

  const closeMenu = (): void => {
    setAnchorElement(null);
  };
  const onCancel = (): void => {
    closeMenu();
    props.onCancel();
  };

  return (
    <div className="analysis-session-topbar-overflow">
      <Button
        view="flat"
        size="s"
        aria-label={ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.overflowButtonAriaLabel}
        title={ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.overflowButtonAriaLabel}
        className="analysis-session-topbar-overflow__trigger"
        onClick={(event) => {
          setAnchorElement((current) => (current ? null : event.currentTarget));
        }}
      >
        <span aria-hidden="true" className="analysis-session-topbar-overflow__dots">
          ⋮
        </span>
      </Button>
      <Popup
        open={anchorElement !== null}
        anchorElement={anchorElement}
        placement={["bottom-end", "bottom-start"]}
        strategy="fixed"
        hasArrow
        className="analysis-session-topbar-overflow__popup"
        onOpenChange={(open) => {
          if (!open) closeMenu();
        }}
      >
        <div className="analysis-session-topbar-overflow__menu" role="menu">
          <Text
            as="span"
            variant="caption-2"
            color="secondary"
            className="analysis-session-topbar-overflow__title"
          >
            {ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.overflowMenuTitle}
          </Text>
          <Button
            view="flat"
            size="m"
            width="max"
            loading={props.isCancelPending}
            disabled={props.isCancelPending}
            aria-label={ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.cancelButtonAriaLabel}
            className="analysis-session-topbar-overflow__cancel"
            onClick={onCancel}
          >
            <Icon data={TrashBin} size={14} />
            <span>{ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.cancelButton}</span>
          </Button>
        </div>
      </Popup>
    </div>
  );
}

function resolveResultDestinations(
  props: AnalysisSessionTopbarProgressProps,
): readonly ResultDestination[] {
  const trackerSuffix = props.trackerKey ? ` ${props.trackerKey}` : "";
  const destinations: ResultDestination[] = [];

  if (props.canOpenReview) {
    destinations.push({
      kind: "review",
      title: ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.openReviewDestinationTitle,
      subtitle: `${ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.openReviewDestinationSubtitle}${trackerSuffix}`,
      iconSrc: sovaLogo,
      onClick: props.onOpenReview,
    });
  }

  if (props.canDownloadReviewReport) {
    destinations.push({
      kind: "reviewPdf",
      title: ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.downloadReviewDestinationTitle,
      subtitle: `${ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.downloadReviewDestinationSubtitle}${trackerSuffix}`,
      iconSrc: sovaLogo,
      onClick: props.onDownloadReviewReport,
    });
  }

  if (props.canOpenCases) {
    destinations.push({
      kind: "cases",
      title: ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.openCasesDestinationTitle,
      subtitle: `${ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.openCasesDestinationSubtitle}${trackerSuffix}`,
      iconSrc: tmsLogo,
      onClick: props.onOpenCases,
    });
  }

  if (props.wikiUrl) {
    destinations.push({
      kind: "wiki",
      title: ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.openWikiDestinationTitle,
      subtitle: `${ANALYSIS_SESSION_TOPBAR_PROGRESS_COPY.openWikiDestinationSubtitle}${trackerSuffix}`,
      iconSrc: wikiLogo,
      onClick: props.onOpenWiki,
    });
  }

  return destinations;
}
