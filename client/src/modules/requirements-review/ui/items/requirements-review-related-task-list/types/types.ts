import type {RequirementsReviewScopeRelatedTask} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";

export type RequirementsReviewRelatedTaskListProps = Readonly<{
  relatedTasks: readonly RequirementsReviewScopeRelatedTask[];
}>;
