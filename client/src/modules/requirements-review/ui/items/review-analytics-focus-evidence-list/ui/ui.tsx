import {ReviewAnalyticsFocusRichText} from "@/modules/requirements-review/ui/items/review-analytics-focus-rich-text";
import {sanitizeExternalHref} from "@/shared/security/url/safe-url";

import type {
  ReviewAnalyticsFocusEvidenceItemProps,
  ReviewAnalyticsFocusEvidenceListProps,
} from "../types/types";

export function ReviewAnalyticsFocusEvidenceList(
  props: ReviewAnalyticsFocusEvidenceListProps,
) {
  if (props.evidence.length === 0) {
    return null;
  }

  return (
    <div className="review-analytics-focus__evidence">
      <span className="review-analytics-focus__evidence-label">
        {props.label}
      </span>

      <div className="review-analytics-focus__evidence-list">
        {props.evidence.map((evidence, index) => (
          <ReviewAnalyticsFocusEvidenceItem
            evidence={evidence}
            key={`${evidence.sourceId}:${evidence.label}:${index}`}
          />
        ))}
      </div>
    </div>
  );
}

function ReviewAnalyticsFocusEvidenceItem(
  props: ReviewAnalyticsFocusEvidenceItemProps,
) {
  const label = (
    <span className="review-analytics-focus__evidence-source">
      {props.evidence.label}
    </span>
  );
  const safeUrl = sanitizeExternalHref(props.evidence.url);

  return (
    <div className="review-analytics-focus__evidence-item">
      {safeUrl ? (
        <a
          className="review-analytics-focus__evidence-link"
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {label}
        </a>
      ) : (
        label
      )}

      {props.evidence.quote ? (
        <blockquote className="review-analytics-focus__evidence-quote">
          <ReviewAnalyticsFocusRichText text={props.evidence.quote} tone="quote" />
        </blockquote>
      ) : null}
    </div>
  );
}
