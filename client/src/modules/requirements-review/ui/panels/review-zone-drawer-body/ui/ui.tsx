import {Chart} from "@gravity-ui/charts";
import {Select, Text} from "@gravity-ui/uikit";

import {REVIEW_SECTION_SEVERITY_FILTER_OPTIONS} from "@/modules/requirements-review/constants";
import {REQUIREMENTS_REVIEW_SCREEN_COPY} from "@/modules/requirements-review/constants/requirements-review-screen-copy/requirements-review-screen-copy.constants";
import {
  createReviewZonePriorityShareChartData,
  createReviewZonePriorityShareLegendRows,
} from "@/modules/requirements-review/ui/blocks/review-dashboard-charts/helpers";
import {REVIEW_DASHBOARD_CHART_COLORS_BY_THEME} from "@/modules/requirements-review/ui/blocks/review-dashboard-charts/constants/constants";
import {useApplicationTheme} from "@/shared/theme/application-theme";
import {ReviewDrawerSummaryMetrics} from "@/modules/requirements-review/ui/items/review-drawer-summary-metrics";
import {ReviewZoneSectionList} from "@/modules/requirements-review/ui/items/review-zone-section-list";

import type {ReviewZoneDrawerBodyProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Zone Drawer Body` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewZoneDrawerBody(props: ReviewZoneDrawerBodyProps) {
  const {resolvedTheme} = useApplicationTheme();
  const chartColors = REVIEW_DASHBOARD_CHART_COLORS_BY_THEME[resolvedTheme];
  const chartData =
    props.zone.severity.total > 0
      ? createReviewZonePriorityShareChartData(props.zone, chartColors)
      : null;
  const legendRows = createReviewZonePriorityShareLegendRows(props.zone);

  return (
    <div className="requirements-review-drawer__body">
      <section className="requirements-review-drawer__lead">
        <Text
          as="p"
          variant="body-1"
          color="secondary"
          className="requirements-review-drawer__paragraph"
        >
          {props.zone.description}
        </Text>
      </section>

      <section className="requirements-review-drawer__section requirements-review-drawer__section--zone-summary">
        <Text
          as="h3"
          variant="subheader-1"
          className="requirements-review-drawer__section-title"
        >
          {REQUIREMENTS_REVIEW_SCREEN_COPY.zoneDrawerSummaryTitle}
        </Text>

        <div className="requirements-review-drawer__summary-card requirements-review-drawer__summary-card--zone">
          <ReviewDrawerSummaryMetrics
            severity={props.zone.severity}
            sectionsCount={props.zone.sections.length}
            isZone
          />

          {chartData ? (
            <div className="requirements-review-drawer__zone-priority-visual">
              <div className="requirements-review-drawer__zone-priority-legend">
                {legendRows.map((item) => (
                  <div
                    className={`requirements-review-drawer__zone-priority-legend-item requirements-review-drawer__zone-priority-legend-item--${item.key}`}
                    key={item.key}
                  >
                    <span className="requirements-review-drawer__zone-priority-legend-dot" />
                    <span className="requirements-review-drawer__zone-priority-legend-label">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="requirements-review-drawer__zone-priority-chart">
                <Chart data={chartData} />
              </div>
            </div>
          ) : (
            <p className="requirements-review-drawer__zone-priority-chart-empty">
              {REQUIREMENTS_REVIEW_SCREEN_COPY.zoneDrawerChartEmptyMessage}
            </p>
          )}
        </div>
      </section>

      <section className="requirements-review-drawer__section requirements-review-drawer__section--findings">
        <div className="requirements-review-drawer__findings-header">
          <Text
            as="h3"
            variant="subheader-1"
            className="requirements-review-drawer__section-title"
          >
            {REQUIREMENTS_REVIEW_SCREEN_COPY.zoneDrawerFindingsTitle}
          </Text>

          <span className="requirements-review-drawer__section-count">
            {props.visibleZoneFindingsCount} / {props.zone.severity.total}
          </span>
        </div>

        <div className="requirements-review-drawer__filter-toolbar requirements-review-drawer__filter-toolbar--zone">
          <div className="requirements-review-drawer__filter-control">
            <span className="requirements-review-drawer__filter-label">
              {REQUIREMENTS_REVIEW_SCREEN_COPY.zoneDrawerFindingTypeFilterLabel}
            </span>

            <Select
              size="l"
              width="max"
              pin="round-round"
              value={[props.zoneFindingTypeFilter]}
              options={[...props.zoneFindingTypeFilterOptions]}
              className="requirements-review-drawer__filter-select requirements-review-drawer__filter-select--type"
              popupClassName="requirements-review-drawer__filter-select-popup"
              onUpdate={props.onUpdateZoneFindingTypeFilter}
            />
          </div>

          <div className="requirements-review-drawer__filter-control">
            <span className="requirements-review-drawer__filter-label">
              {REQUIREMENTS_REVIEW_SCREEN_COPY.sectionDrawerFilterLabel}
            </span>

            <Select
              size="l"
              width="max"
              pin="round-round"
              value={[props.zoneSeverityFilter]}
              options={[...REVIEW_SECTION_SEVERITY_FILTER_OPTIONS]}
              className="requirements-review-drawer__filter-select requirements-review-drawer__filter-select--severity"
              popupClassName="requirements-review-drawer__filter-select-popup"
              onUpdate={props.onUpdateZoneSeverityFilter}
            />
          </div>
        </div>

        {props.visibleZoneSections.length === 0 ? (
          <p className="requirements-review-drawer__empty-section">
            {REQUIREMENTS_REVIEW_SCREEN_COPY.zoneDrawerEmptyFilteredMessage}
          </p>
        ) : (
          <ReviewZoneSectionList
            sections={props.visibleZoneSections}
            sessionId={props.sessionId}
            activeScopeId={props.activeScopeId}
            sourceReferences={props.sourceReferences}
            feedbackByItemId={props.feedbackByItemId}
            feedbackErrorByItemId={props.feedbackErrorByItemId}
            onSubmitReviewItemFeedback={props.onSubmitReviewItemFeedback}
          />
        )}
      </section>
    </div>
  );
}
