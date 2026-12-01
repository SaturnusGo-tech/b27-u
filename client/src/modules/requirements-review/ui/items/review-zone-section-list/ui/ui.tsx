import {Text} from "@gravity-ui/uikit";

import {REQUIREMENTS_REVIEW_SCREEN_COPY} from "@/modules/requirements-review/constants/requirements-review-screen-copy/requirements-review-screen-copy.constants";
import {ReviewDrawerFindingList} from "@/modules/requirements-review/ui/items/review-drawer-finding-list";

import type {ReviewZoneSectionListProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Zone Section List` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewZoneSectionList(props: ReviewZoneSectionListProps) {
  return (
    <div className="requirements-review-drawer__zone-sections requirements-review-drawer__zone-sections--filtered">
      {props.sections.map((section) => (
        <section className="requirements-review-drawer__zone-section" key={section.key}>
          <header className="requirements-review-drawer__zone-section-header">
            <Text
              as="h4"
              variant="subheader-1"
              className="requirements-review-drawer__zone-section-title"
            >
              {section.title}
            </Text>

            <span className="requirements-review-drawer__section-count">
              {section.findings.length}
            </span>
          </header>

          {section.findings.length === 0 ? (
            <p className="requirements-review-drawer__empty-section">
              {REQUIREMENTS_REVIEW_SCREEN_COPY.zoneDrawerEmptySection}
            </p>
          ) : (
            <ReviewDrawerFindingList
              findings={section.findings}
              sessionId={props.sessionId}
              activeScopeId={props.activeScopeId}
              sectionKey={section.key}
              sourceReferences={props.sourceReferences}
              feedbackByItemId={props.feedbackByItemId}
              feedbackErrorByItemId={props.feedbackErrorByItemId}
              onSubmitReviewItemFeedback={props.onSubmitReviewItemFeedback}
            />
          )}
        </section>
      ))}
    </div>
  );
}
