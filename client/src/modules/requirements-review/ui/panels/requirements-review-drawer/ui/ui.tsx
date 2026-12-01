import {Drawer} from "@gravity-ui/uikit";

import "@/modules/requirements-review/styles/requirements-review-drawer-shell/requirements-review-drawer-shell.css";
import "@/modules/requirements-review/styles/requirements-review-drawer-summary/requirements-review-drawer-summary.css";
import "@/modules/requirements-review/styles/requirements-review-drawer-findings/requirements-review-drawer-findings.css";
import "@/modules/requirements-review/styles/requirements-review-drawer-responsive/requirements-review-drawer-responsive.css";
import {RequirementsReviewDrawerHeader} from "@/modules/requirements-review/ui/items/requirements-review-drawer-header";
import {ReviewQuestionDrawerBody} from "@/modules/requirements-review/ui/panels/review-question-drawer-body";
import {ReviewSectionDrawerBody} from "@/modules/requirements-review/ui/panels/review-section-drawer-body";
import {ReviewZoneDrawerBody} from "@/modules/requirements-review/ui/panels/review-zone-drawer-body";

import type {RequirementsReviewDrawerProps} from "../types/types";

/**
 * Рендерит UI-блок `Requirements Review Drawer` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function RequirementsReviewDrawer(props: RequirementsReviewDrawerProps) {
  const detail = props.drawerDetail;

  return (
    <Drawer
      open={Boolean(detail)}
      placement="right"
      size={760}
      contentOverflow="auto"
      onOpenChange={(open) => {
        if (!open) {
          props.onCloseDrawer();
        }
      }}
    >
      {detail ? (
        <div className="requirements-review-drawer">
          <RequirementsReviewDrawerHeader
            detail={detail}
            onClose={props.onCloseDrawer}
          />

          {detail.kind === "question" ? (
            <ReviewQuestionDrawerBody
              question={detail.question}
              sessionId={props.sessionId}
              activeScopeId={props.activeScopeId}
              sourceReferences={props.sourceReferences}
              feedback={props.feedbackByItemId.get(detail.question.id) ?? null}
              feedbackErrorMessage={
                props.feedbackErrorByItemId.get(detail.question.id) ?? null
              }
              onSubmitReviewItemFeedback={props.onSubmitReviewItemFeedback}
            />
          ) : detail.kind === "zone" ? (
            <ReviewZoneDrawerBody
              zone={detail.zone}
              sessionId={props.sessionId}
              activeScopeId={props.activeScopeId}
              sourceReferences={props.sourceReferences}
              feedbackByItemId={props.feedbackByItemId}
              feedbackErrorByItemId={props.feedbackErrorByItemId}
              zoneFindingTypeFilter={props.zoneFindingTypeFilter}
              zoneFindingTypeFilterOptions={props.zoneFindingTypeFilterOptions}
              zoneSeverityFilter={props.zoneSeverityFilter}
              visibleZoneSections={props.visibleZoneSections}
              visibleZoneFindingsCount={props.visibleZoneFindingsCount}
              onUpdateZoneFindingTypeFilter={props.onUpdateZoneFindingTypeFilter}
              onUpdateZoneSeverityFilter={props.onUpdateZoneSeverityFilter}
              onSubmitReviewItemFeedback={props.onSubmitReviewItemFeedback}
            />
          ) : (
            <ReviewSectionDrawerBody
              section={detail.section}
              sessionId={props.sessionId}
              activeScopeId={props.activeScopeId}
              sourceReferences={props.sourceReferences}
              feedbackByItemId={props.feedbackByItemId}
              feedbackErrorByItemId={props.feedbackErrorByItemId}
              sectionSeverityFilter={props.sectionSeverityFilter}
              visibleSectionFindings={props.visibleSectionFindings}
              onUpdateSectionSeverityFilter={
                props.onUpdateSectionSeverityFilter
              }
              onSubmitReviewItemFeedback={props.onSubmitReviewItemFeedback}
            />
          )}
        </div>
      ) : null}
    </Drawer>
  );
}
