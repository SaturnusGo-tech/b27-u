import {ReviewFindingCard} from "@/modules/requirements-review/ui/items/review-finding-card";

import type {ReviewDrawerFindingListProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Drawer Finding List` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewDrawerFindingList(props: ReviewDrawerFindingListProps) {
  const className = props.isFiltered
    ? "requirements-review-drawer__finding-list requirements-review-drawer__finding-list--filtered"
    : "requirements-review-drawer__finding-list";

  return (
    <div className={className}>
      {props.findings.map((finding) => (
        <ReviewFindingCard
          key={finding.id}
          finding={finding}
          sessionId={props.sessionId}
          activeScopeId={props.activeScopeId}
          sectionKey={props.sectionKey}
          sourceReferences={props.sourceReferences}
          feedback={props.feedbackByItemId.get(finding.id) ?? null}
          feedbackErrorMessage={
            props.feedbackErrorByItemId.get(finding.id) ?? null
          }
          onSubmitReviewItemFeedback={props.onSubmitReviewItemFeedback}
        />
      ))}
    </div>
  );
}
