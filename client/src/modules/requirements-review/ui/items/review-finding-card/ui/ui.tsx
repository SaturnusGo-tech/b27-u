import {REVIEW_SEVERITY_LABELS} from "@/modules/requirements-review/constants";
import "@/modules/requirements-review/styles/review-finding-card/review-finding-card.css";
import {ReviewEvidenceReferenceList} from "@/modules/requirements-review/ui/items/review-evidence-reference-list";
import {ReviewItemFeedbackControl} from "@/modules/requirements-review-feedback/ui/review-item-feedback-control/review-item-feedback-control";

import type {ReviewFindingCardProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Finding Card` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewFindingCard(props: ReviewFindingCardProps) {
  const hasEvidenceQuotes = props.finding.evidenceRefs.some((reference) =>
    reference.quote.trim().length > 0,
  );
  const detailRows = [
    {label: "Почему важно", value: props.finding.impact},
    {label: "Что сделать", value: props.finding.action},
  ].filter((row): row is {label: string; value: string} =>
    typeof row.value === "string" && row.value.trim().length > 0,
  );

  return (
    <article
      className={`review-finding-card review-finding-card--${props.finding.severity}`}
    >
      <header className="review-finding-card__header">
        <span className="review-finding-card__severity">
          <span className="review-finding-card__severity-dot" />

          <span className="review-finding-card__severity-label">
            {REVIEW_SEVERITY_LABELS[props.finding.severity]}
          </span>
        </span>

        <h4 className="review-finding-card__title">
          {props.finding.title}
        </h4>
      </header>

      <p className="review-finding-card__description">
        {props.finding.description}
      </p>

      {detailRows.length > 0 ? (
        <dl className="review-finding-card__decision-map">
          {detailRows.map((row) => (
            <div className="review-finding-card__decision" key={row.label}>
              <dt className="review-finding-card__decision-label">
                {row.label}
              </dt>
              <dd className="review-finding-card__decision-value">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {hasEvidenceQuotes ? (
        <div className="review-finding-card__sources">
          <span className="review-finding-card__sources-label">
            Подтверждающие фрагменты
          </span>

          <ReviewEvidenceReferenceList
            evidenceRefs={props.finding.evidenceRefs}
            fallbackSourceIds={props.finding.sourceIds}
            sourceReferences={props.sourceReferences}
          />
        </div>
      ) : null}

      <ReviewItemFeedbackControl
        sessionId={props.sessionId}
        scopeId={props.activeScopeId}
        itemId={props.finding.id}
        itemKind="finding"
        sectionKey={props.sectionKey}
        itemTitle={props.finding.title}
        itemExcerpt={props.finding.description}
        feedback={props.feedback}
        errorMessage={props.feedbackErrorMessage}
        onSubmit={props.onSubmitReviewItemFeedback}
      />
    </article>
  );
}
