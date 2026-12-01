import {Loader} from "@gravity-ui/uikit";
import {createPortal} from "react-dom";

import "@/modules/analysis-session/styles/analysis-session-screen/analysis-session-screen.css";
import {AnalysisProgressListing} from "@/modules/analysis-session/ui/blocks/analysis-progress-listing";
import {AnalysisScopeProgress} from "@/modules/analysis-session/ui/blocks/analysis-scope-progress";
import {AnalysisSessionHeader} from "@/modules/analysis-session/ui/blocks/analysis-session-header";
import {
  AnalysisSessionTopbarOverflowActions,
  AnalysisSessionTopbarProgress,
} from "@/modules/analysis-session/ui/items/analysis-session-topbar-progress";
import {ErrorState} from "@/shared/ui/error-state/error-state";

import {ANALYSIS_SESSION_SCREEN_COPY} from "../constants/analysis-session-screen.constants";
import {useAnalysisSessionScreenController} from "../hook/analysis-session-screen.hook";
import {useAnalysisSessionTopbarProgressSlotRoot} from "../../analysis-session-topbar-progress-slot";

/**
 * Рендерит UI-блок `Analysis Session Screen` в составе экрана хода анализа и live-прогресса.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function AnalysisSessionScreen() {
  const {progressSlotRoot, overflowSlotRoot} = useAnalysisSessionTopbarProgressSlotRoot();
  const {
    isLoading,
    errorMessage,
    headerProps,
    listingProps,
    scopeProgressProps,
    topbarProgressProps,
    topbarOverflowActionsProps,
    onRetry,
  } = useAnalysisSessionScreenController();

  if (isLoading) {
    return (
      <section
        aria-busy="true"
        className="sova-page analysis-session-screen analysis-session-screen--loading"
      >
        <div
          aria-label={ANALYSIS_SESSION_SCREEN_COPY.loadingMessage}
          className="analysis-session-screen__loading-state"
          role="status"
        >
          <Loader className="analysis-session-screen__loader" size="l" />
        </div>
      </section>
    );
  }

  if (
    errorMessage ||
    !headerProps ||
    !listingProps ||
    !scopeProgressProps ||
    !topbarProgressProps ||
    !topbarOverflowActionsProps
  ) {
    return (
      <section className="sova-page analysis-session-screen analysis-session-screen--error">
        <div className="analysis-session-screen__error-shell">
          <ErrorState
            message={
              errorMessage ?? ANALYSIS_SESSION_SCREEN_COPY.loadErrorFallback
            }
            actionLabel={ANALYSIS_SESSION_SCREEN_COPY.retryLabel}
            onAction={onRetry}
          />
        </div>
      </section>
    );
  }

  return (
    <>
      {progressSlotRoot
        ? createPortal(
            <AnalysisSessionTopbarProgress {...topbarProgressProps} />,
            progressSlotRoot,
          )
        : null}
      {overflowSlotRoot
        ? createPortal(
            <AnalysisSessionTopbarOverflowActions {...topbarOverflowActionsProps} />,
            overflowSlotRoot,
          )
        : null}

      <section className="sova-page analysis-session-screen">
        <main className="analysis-session-screen__workspace">
          <AnalysisSessionHeader {...headerProps} />
          <AnalysisScopeProgress {...scopeProgressProps} />
          <AnalysisProgressListing {...listingProps} />
        </main>
      </section>
    </>
  );
}
