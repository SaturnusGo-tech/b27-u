import {SessionExports} from "@/modules/analysis-result/ui/session-exports";
import {ChevronRight, FileText} from "@gravity-ui/icons";
import {Icon} from "@gravity-ui/uikit";

import {REQUIREMENTS_REVIEW_SCREEN_COPY} from "@/modules/requirements-review/constants/requirements-review-screen-copy/requirements-review-screen-copy.constants";
import {RequirementsReviewHeader} from "@/modules/requirements-review/ui/blocks/requirements-review-header";
import {RequirementsReviewScopeSwitcher} from "@/modules/requirements-review/ui/blocks/requirements-review-scope-switcher";
import {ReviewDashboardCharts} from "@/modules/requirements-review/ui/blocks/review-dashboard-charts";
import {ReviewDashboardOverview} from "@/modules/requirements-review/ui/blocks/review-dashboard-overview";
import {ReviewQuestionsPanel} from "@/modules/requirements-review/ui/blocks/review-questions-panel";
import {ReviewResponsibilityZones} from "@/modules/requirements-review/ui/blocks/review-responsibility-zones";
import {RequirementsReviewDrawer} from "@/modules/requirements-review/ui/panels/requirements-review-drawer";
import tmsLogo from "@/shared/assets/icons/test-cases.svg";

import type {RequirementsReviewDashboardScreenProps} from "../types/types";

/**
 * Рендерит UI-блок `Requirements Review Dashboard Screen` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function RequirementsReviewDashboardScreen(
  props: RequirementsReviewDashboardScreenProps,
) {
  const isTopMode = props.isTopIssuesActive && Boolean(props.topIssuesDashboard);
  const visibleDashboard =
    isTopMode && props.topIssuesDashboard
      ? props.topIssuesDashboard
      : props.dashboard;

  return (
    <section className="sova-page requirements-review-screen">
      <div className="requirements-review-screen__layout">
        <main className="requirements-review-screen__workspace">
          <RequirementsReviewHeader
            generatedAtLabel={visibleDashboard.generatedAtLabel}
          />

          <div
            key={props.activeScopeId}
            className="requirements-review-screen__scope-content"
          >
            <ReviewDashboardOverview
              dashboard={visibleDashboard}
              wikiDocumentationUrl={props.wikiDocumentationUrl}
            />

            <ReviewDashboardCharts
              zones={visibleDashboard.zones}
              severity={visibleDashboard.severity}
              onOpenSectionDetails={props.onOpenSectionDetails}
            />

            <ReviewResponsibilityZones
              zones={visibleDashboard.zones}
              onOpenZoneDetails={props.onOpenZoneDetails}
            />

            <ReviewQuestionsPanel
              questions={visibleDashboard.questions}
              onOpenQuestionDetails={props.onOpenQuestionDetails}
            />

            <SessionExports sessionId={props.sessionId} />
            <RequirementsReviewResultActions
              canOpenCases={props.canOpenCases}
              onDownloadReviewReport={props.onDownloadReviewReport}
              onOpenCases={props.onOpenCases}
            />
          </div>
        </main>

        <RequirementsReviewScopeSwitcher {...props.scopeSwitcherProps} />
      </div>

      <RequirementsReviewDrawer
        drawerDetail={props.drawerDetail}
        sessionId={props.sessionId}
        activeScopeId={props.activeScopeId}
        sourceReferences={props.scopeSwitcherProps.context.sourceReferences}
        sectionSeverityFilter={props.sectionSeverityFilter}
        visibleSectionFindings={props.visibleSectionFindings}
        zoneFindingTypeFilter={props.zoneFindingTypeFilter}
        zoneFindingTypeFilterOptions={props.zoneFindingTypeFilterOptions}
        zoneSeverityFilter={props.zoneSeverityFilter}
        visibleZoneSections={props.visibleZoneSections}
        visibleZoneFindingsCount={props.visibleZoneFindingsCount}
        feedbackByItemId={props.feedbackByItemId}
        feedbackErrorByItemId={props.feedbackErrorByItemId}
        onSubmitReviewItemFeedback={props.onSubmitReviewItemFeedback}
        onUpdateSectionSeverityFilter={props.onUpdateSectionSeverityFilter}
        onUpdateZoneFindingTypeFilter={props.onUpdateZoneFindingTypeFilter}
        onUpdateZoneSeverityFilter={props.onUpdateZoneSeverityFilter}
        onCloseDrawer={props.onCloseDrawer}
      />
    </section>
  );
}

type RequirementsReviewResultActionsProps = Readonly<{
  canOpenCases: boolean;
  onDownloadReviewReport: () => void;
  onOpenCases: () => void;
}>;

function RequirementsReviewResultActions(
  props: RequirementsReviewResultActionsProps,
) {
  return (
    <div className="requirements-review-screen__result-actions">
      <button
        type="button"
        className="requirements-review-screen__result-action"
        onClick={props.onDownloadReviewReport}
      >
        <span className="requirements-review-screen__result-action-text">
          {REQUIREMENTS_REVIEW_SCREEN_COPY.downloadReviewReportActionLabel}
        </span>
        <Icon
          data={FileText}
          size={16}
          className="requirements-review-screen__result-action-icon"
        />
        <Icon
          data={ChevronRight}
          size={16}
          className="requirements-review-screen__result-action-chevron"
        />
      </button>

      {props.canOpenCases ? (
        <button
          type="button"
          className="requirements-review-screen__result-action"
          onClick={props.onOpenCases}
        >
          <span className="requirements-review-screen__result-action-text">
            {REQUIREMENTS_REVIEW_SCREEN_COPY.openTmsActionLabel}
          </span>
          <img
            src={tmsLogo}
            alt=""
            className="requirements-review-screen__result-action-logo"
          />
          <Icon
            data={ChevronRight}
            size={16}
            className="requirements-review-screen__result-action-chevron"
          />
        </button>
      ) : null}
    </div>
  );
}
