import {Chart} from "@gravity-ui/charts";
import {Text} from "@gravity-ui/uikit";

import "@/modules/requirements-review/styles/review-dashboard-charts/review-dashboard-charts.css";

import {useApplicationTheme} from "@/shared/theme/application-theme";
import {
  REVIEW_DASHBOARD_CHART_COLORS_BY_THEME,
  REVIEW_DASHBOARD_CHARTS_COPY,
} from "../constants/constants";
import {
  createReviewSectionLoadChartData,
  createReviewZoneSeverityChartData,
  createSeverityLegendRows,
} from "../helpers";
import type {ReviewDashboardChartsProps} from "../types/types";

export function ReviewDashboardCharts(props: ReviewDashboardChartsProps) {
  const {resolvedTheme} = useApplicationTheme();
  const chartColors = REVIEW_DASHBOARD_CHART_COLORS_BY_THEME[resolvedTheme];
  const severityChartData = createReviewZoneSeverityChartData(
    props.zones,
    chartColors,
  );
  const sectionLoadChartData = createReviewSectionLoadChartData(
    props.zones,
    props.onOpenSectionDetails,
    chartColors,
  );
  const severityLegendRows = createSeverityLegendRows(props.severity);

  return (
    <section className="review-dashboard-charts">
      <header className="review-dashboard-charts__header">
        <div className="review-dashboard-charts__copy">
          <Text
            as="h2"
            variant="subheader-2"
            className="review-dashboard-charts__title"
          >
            {REVIEW_DASHBOARD_CHARTS_COPY.title}
          </Text>

          <Text
            as="p"
            variant="body-1"
            color="secondary"
            className="review-dashboard-charts__description"
          >
            {REVIEW_DASHBOARD_CHARTS_COPY.description}
          </Text>
        </div>
      </header>

      <div className="review-dashboard-charts__rows">
        <article className="review-dashboard-charts__row">
          <div className="review-dashboard-charts__row-copy">
            <Text
              as="h3"
              variant="subheader-1"
              className="review-dashboard-charts__row-title"
            >
              {REVIEW_DASHBOARD_CHARTS_COPY.severityMatrixTitle}
            </Text>

            <Text
              as="p"
              variant="body-1"
              color="secondary"
              className="review-dashboard-charts__row-description"
            >
              {REVIEW_DASHBOARD_CHARTS_COPY.severityMatrixDescription}
            </Text>
          </div>

          <div className="review-dashboard-charts__row-content">
            <div className="review-dashboard-charts__plot review-dashboard-charts__plot--wide">
              <Chart data={severityChartData} />
            </div>

            <div className="review-dashboard-charts__legend">
              {severityLegendRows.map((item) => (
                <div
                  className={`review-dashboard-charts__legend-item review-dashboard-charts__legend-item--${item.key}`}
                  key={item.key}
                >
                  <span className="review-dashboard-charts__legend-dot" />

                  <span className="review-dashboard-charts__legend-label">
                    {item.label}
                  </span>

                  <strong className="review-dashboard-charts__legend-value">
                    {item.value}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="review-dashboard-charts__row">
          <div className="review-dashboard-charts__row-copy">
            <Text
              as="h3"
              variant="subheader-1"
              className="review-dashboard-charts__row-title"
            >
              {REVIEW_DASHBOARD_CHARTS_COPY.sectionLoadTitle}
            </Text>

            <Text
              as="p"
              variant="body-1"
              color="secondary"
              className="review-dashboard-charts__row-description"
            >
              {REVIEW_DASHBOARD_CHARTS_COPY.sectionLoadDescription}
            </Text>
          </div>

          <div className="review-dashboard-charts__row-content">
            <div className="review-dashboard-charts__plot review-dashboard-charts__plot--pie">
              <Chart data={sectionLoadChartData} />
            </div>

            <Text
              as="p"
              variant="body-1"
              color="secondary"
              className="review-dashboard-charts__row-hint"
            >
              {REVIEW_DASHBOARD_CHARTS_COPY.sectionLoadHint}
            </Text>
          </div>
        </article>
      </div>
    </section>
  );
}
