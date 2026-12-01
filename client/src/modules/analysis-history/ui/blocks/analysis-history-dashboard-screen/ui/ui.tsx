import {Button, Text} from "@gravity-ui/uikit";

import sovaLogo from "@/shared/assets/brand/logo/sova.png";
import {ANALYSIS_HISTORY_SCREEN_COPY} from "@/modules/analysis-history/constants";
import {AnalysisHistoryTable} from "@/modules/analysis-history/ui/blocks/analysis-history-table";

import type {AnalysisHistoryDashboardScreenProps} from "../types/types";

/**
 * Рендерит UI-блок экрана истории анализов.
 * Компонент получает уже подготовленное состояние через props и не содержит бизнес-логики.
 */
export function AnalysisHistoryDashboardScreen(
  props: AnalysisHistoryDashboardScreenProps,
) {
  return (
    <section className="sova-page analysis-history-screen">
      <main className="analysis-history-screen__workspace">
        <header className="analysis-history-screen__header">
          <Text
            as="h1"
            variant="display-1"
            className="analysis-history-screen__title"
          >
            {ANALYSIS_HISTORY_SCREEN_COPY.title}
          </Text>
        </header>

        {props.items.length === 0 ? (
          <div className="analysis-history-screen__empty-state">
            <img
              src={sovaLogo}
              alt="Sova"
              className="analysis-history-screen__empty-logo"
            />

            <Text
              as="h2"
              variant="subheader-2"
              className="analysis-history-screen__empty-title"
            >
              {ANALYSIS_HISTORY_SCREEN_COPY.emptyTitle}
            </Text>

            <Text
              as="p"
              variant="body-1"
              color="secondary"
              className="analysis-history-screen__empty-message"
            >
              {ANALYSIS_HISTORY_SCREEN_COPY.emptyMessage}
            </Text>
          </div>
        ) : (
          <div className="analysis-history-screen__table-shell">
            <AnalysisHistoryTable
              items={props.items}
              onOpen={props.onOpenEntry}
            />
          </div>
        )}

        {props.hasNextPage ? (
          <div className="analysis-history-screen__pagination">
            <Button
              view="normal"
              size="l"
              loading={props.isFetchingNextPage}
              disabled={props.isFetchingNextPage}
              className="analysis-history-screen__load-more"
              onClick={props.onLoadMore}
            >
              {props.isFetchingNextPage
                ? ANALYSIS_HISTORY_SCREEN_COPY.loadMorePendingLabel
                : ANALYSIS_HISTORY_SCREEN_COPY.loadMoreLabel}
            </Button>
          </div>
        ) : null}
      </main>
    </section>
  );
}