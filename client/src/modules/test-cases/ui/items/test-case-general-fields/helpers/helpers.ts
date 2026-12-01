import type {RequirementsReviewScopeSourceReference} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";

import type {RenderableTestCaseSource} from "../types/types";

export function resolveRenderableSource(
  sourceId: string,
  reference: RequirementsReviewScopeSourceReference | undefined,
): RenderableTestCaseSource {
  return {
    id: sourceId,
    label: reference?.label ?? sourceId,
    href: reference?.href ?? null,
    sourceKind: reference?.sourceKind ?? "generic",
  };
}
