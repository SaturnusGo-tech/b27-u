import type {RequirementsReviewScopeDocumentationLink} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";

export type RequirementsReviewDocumentationListProps = Readonly<{
  documentationLinks: readonly RequirementsReviewScopeDocumentationLink[];
}>;
