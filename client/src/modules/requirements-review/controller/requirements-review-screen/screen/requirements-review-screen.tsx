import {Loader} from "@gravity-ui/uikit";
import type {ReactNode} from "react";
import {createPortal} from "react-dom";

import "@/modules/requirements-review/styles/requirements-review-screen-layout/requirements-review-screen-layout.css";
import {REQUIREMENTS_REVIEW_SCREEN_COPY} from "@/modules/requirements-review/constants/requirements-review-screen-copy/requirements-review-screen-copy.constants";
import {RequirementsReviewDashboardScreen} from "@/modules/requirements-review/ui/blocks/requirements-review-dashboard-screen";
import {
  RequirementsReviewPinAction,
  RequirementsReviewTopIssuesAction,
} from "@/modules/requirements-review/ui/items/requirements-review-topbar-actions";
import {ErrorState} from "@/shared/ui/error-state/error-state";

import {useRequirementsReviewTopbarActionsSlotRoot} from "../../requirements-review-topbar-actions-slot";
import {useRequirementsReviewScreenController} from "../hook/requirements-review-screen.hook";

/**
 * Рендерит UI-блок `Requirements Review Screen` в составе экрана review требований.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function RequirementsReviewScreen() {
  const {pinSlotRoot, actionsSlotRoot} =
    useRequirementsReviewTopbarActionsSlotRoot();
  const {isLoading, errorMessage, contentProps, onRetry} =
    useRequirementsReviewScreenController();

  if (isLoading) {
    return renderRequirementsReviewLoadingState(
      <section
        aria-busy="true"
        className="sova-page requirements-review-screen requirements-review-screen--loading"
      >
        <div
          aria-label={REQUIREMENTS_REVIEW_SCREEN_COPY.loadingLabel}
          className="requirements-review-screen__loading-state"
          role="status"
        >
          <Loader className="requirements-review-screen__loader" size="l" />
        </div>
      </section>,
    );
  }

  if (errorMessage || !contentProps) {
    return (
      <section className="sova-page requirements-review-screen requirements-review-screen--error">
        <div className="requirements-review-screen__error-shell">
          <ErrorState
            message={
              errorMessage ?? REQUIREMENTS_REVIEW_SCREEN_COPY.loadErrorFallback
            }
            actionLabel={REQUIREMENTS_REVIEW_SCREEN_COPY.retryLabel}
            onAction={onRetry}
          />
        </div>
      </section>
    );
  }

  return (
    <>
      {pinSlotRoot
        ? createPortal(
            <RequirementsReviewPinAction
              isPinned={contentProps.isPinned}
              onTogglePinned={contentProps.onTogglePinned}
            />,
            pinSlotRoot,
          )
        : null}

      {actionsSlotRoot && contentProps.hasTopIssues
        ? createPortal(
            <RequirementsReviewTopIssuesAction
              isActive={contentProps.isTopIssuesActive}
              onToggle={contentProps.onToggleTopIssues}
            />,
            actionsSlotRoot,
          )
        : null}

      <RequirementsReviewDashboardScreen {...contentProps} />
    </>
  );
}

function renderRequirementsReviewLoadingState(node: ReactNode) {
  if (typeof document === "undefined") {
    return node;
  }

  return createPortal(node, document.body);
}
