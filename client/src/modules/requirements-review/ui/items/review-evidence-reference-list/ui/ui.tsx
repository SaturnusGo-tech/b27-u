import "@/modules/requirements-review/styles/review-evidence-reference-list/review-evidence-reference-list.css";
import {ReviewEvidenceReferenceItem} from "@/modules/requirements-review/ui/items/review-evidence-reference-item";

import {toEvidenceReference} from "../helpers/helpers";
import type {RenderableEvidenceReference} from "../types/types";
import type {ReviewEvidenceReferenceListProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Evidence Reference List` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewEvidenceReferenceList(
  props: ReviewEvidenceReferenceListProps,
) {
  const references = props.evidenceRefs
    .map(toEvidenceReference)
    .filter(hasRenderableQuote);

  if (references.length === 0) {
    return null;
  }

  return (
    <div className="review-evidence-reference-list">
      {references.map((reference) => (
        <ReviewEvidenceReferenceItem key={reference.id} reference={reference} />
      ))}
    </div>
  );
}

function hasRenderableQuote(
  reference: RenderableEvidenceReference,
): boolean {
  return typeof reference.quote === "string" && reference.quote.trim().length > 0;
}
