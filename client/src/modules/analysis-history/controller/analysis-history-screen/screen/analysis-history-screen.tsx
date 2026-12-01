import {Loader} from "@gravity-ui/uikit";
import type {ReactNode} from "react";
import {createPortal} from "react-dom";

import {ANALYSIS_HISTORY_SCREEN_COPY} from "@/modules/analysis-history/constants";
import "@/modules/analysis-history/styles/analysis-history-screen/screen/analysis-history-screen.css";
import {AnalysisHistoryDashboardScreen} from "@/modules/analysis-history/ui/blocks/analysis-history-dashboard-screen";

import {useAnalysisHistoryScreenController} from "../hook/analysis-history-screen.hook";
import {ErrorState} from "@/shared/ui/error-state/error-state";

/**
 * Рендерит UI-блок `Analysis History Screen` в составе экрана истории анализов.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function AnalysisHistoryScreen() {
  const {isLoading, errorMessage, contentProps, onRetry} =
    useAnalysisHistoryScreenController();

  if (isLoading) {
    return renderAnalysisHistoryLoadingState(
      <section
        aria-busy="true"
        className="sova-page analysis-history-screen analysis-history-screen--loading"
      >
        <div
          aria-label={ANALYSIS_HISTORY_SCREEN_COPY.loadingLabel}
          className="analysis-history-screen__loading-state"
          role="status"
        >
          <Loader className="analysis-history-screen__loader" size="l" />
        </div>
      </section>,
    );
  }

  if (errorMessage || !contentProps) {
    return (
      <section className="sova-page analysis-history-screen analysis-history-screen--error">
        <div className="analysis-history-screen__error-shell">
          <ErrorState
            message={
              errorMessage ?? ANALYSIS_HISTORY_SCREEN_COPY.loadErrorFallback
            }
            actionLabel={ANALYSIS_HISTORY_SCREEN_COPY.retryLabel}
            onAction={onRetry}
          />
        </div>
      </section>
    );
  }

  return <AnalysisHistoryDashboardScreen {...contentProps} />;
}

function renderAnalysisHistoryLoadingState(node: ReactNode) {
  if (typeof document === "undefined") {
    return node;
  }

  return createPortal(node, document.body);
}
