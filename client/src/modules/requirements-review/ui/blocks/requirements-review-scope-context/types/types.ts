import type {RequirementsReviewScopeContext} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";

export type RequirementsReviewScopeContextProps = RequirementsReviewScopeContext &
  Readonly<{
    trackerKey: string;
    trackerTitle: string | null;
  }>;
