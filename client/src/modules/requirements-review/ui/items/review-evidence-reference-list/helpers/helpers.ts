import type {RequirementsEvidenceReference} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import type {RequirementsReviewScopeSourceReference} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";

import type {RenderableEvidenceReference} from "../types/types";

/**
 * Преобразует `Evidence Reference` для повторного использования внутри экрана review требований.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function toEvidenceReference(
  reference: RequirementsEvidenceReference,
): RenderableEvidenceReference {
  return {
    id: reference.evidenceId,
    label: reference.label,
    quote: reference.quote,
    href: reference.deepLinkUrl ?? reference.href,
    sourceKind: reference.sourceKind,
  };
}

/**
 * Преобразует `Fallback Reference` для повторного использования внутри экрана review требований.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function toFallbackReference(
  sourceId: string,
  reference: RequirementsReviewScopeSourceReference | undefined,
): RenderableEvidenceReference {
  return {
    id: sourceId,
    label: reference?.label ?? sourceId,
    quote: null,
    href: reference?.href ?? null,
    sourceKind: reference?.sourceKind ?? "generic",
  };
}
