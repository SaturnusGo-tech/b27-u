import {Text} from "@gravity-ui/uikit";

import {REQUIREMENTS_REVIEW_SCREEN_COPY} from "@/modules/requirements-review/constants/requirements-review-screen-copy/requirements-review-screen-copy.constants";
import {ReviewEvidenceReferenceList} from "@/modules/requirements-review/ui/items/review-evidence-reference-list";
import {ReviewItemFeedbackControl} from "@/modules/requirements-review-feedback/ui/review-item-feedback-control/review-item-feedback-control";

import type {ReviewQuestionDrawerBodyProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Question Drawer Body` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewQuestionDrawerBody(props: ReviewQuestionDrawerBodyProps) {
  const hasSources = props.question.evidenceRefs.some((reference) =>
    reference.quote.trim().length > 0,
  );

  return (
    <div className="requirements-review-drawer__body">
      <section className="requirements-review-drawer__section requirements-review-drawer__section--question-rationale">
        <div className="requirements-review-drawer__question-rationale-card">
          <svg
            viewBox="0 0 48 48"
            className="requirements-review-drawer__question-rationale-warning-icon"
            aria-hidden="true"
          >
            <path
              d="M24 5.75 44.25 40.5a3.2 3.2 0 0 1-2.77 4.8H6.52a3.2 3.2 0 0 1-2.77-4.8L24 5.75Z"
              fill="currentColor"
            />
            <path
              d="M24 17.25v12.5"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="24" cy="36" r="2.6" fill="white" />
          </svg>

          <div className="requirements-review-drawer__question-rationale-copy">
            <Text
              as="h3"
              variant="subheader-1"
              className="requirements-review-drawer__question-rationale-title"
            >
              {REQUIREMENTS_REVIEW_SCREEN_COPY.questionDrawerRationaleTitle}
            </Text>

            <Text
              as="p"
              variant="body-1"
              color="secondary"
              className="requirements-review-drawer__question-rationale-text"
            >
              {props.question.rationale}
            </Text>
          </div>
        </div>
      </section>

      {hasSources ? (
        <section className="requirements-review-drawer__section requirements-review-drawer__section--sources">
          <Text
            as="h3"
            variant="subheader-1"
            className="requirements-review-drawer__section-title"
          >
            {REQUIREMENTS_REVIEW_SCREEN_COPY.questionDrawerSourcesTitle}
          </Text>

          <ReviewEvidenceReferenceList
            evidenceRefs={props.question.evidenceRefs}
            fallbackSourceIds={props.question.sourceIds}
            sourceReferences={props.sourceReferences}
          />
        </section>
      ) : null}

      <section className="requirements-review-drawer__section">
        <ReviewItemFeedbackControl
          sessionId={props.sessionId}
          scopeId={props.activeScopeId}
          itemId={props.question.id}
          itemKind="question"
          sectionKey="questions"
          itemTitle={props.question.question}
          itemExcerpt={props.question.rationale}
          feedback={props.feedback}
          errorMessage={props.feedbackErrorMessage}
          onSubmit={props.onSubmitReviewItemFeedback}
        />
      </section>
    </div>
  );
}
