import {Text} from "@gravity-ui/uikit";

import {resolveDocumentationSourceBrandAsset} from "@/modules/analysis-create/service/documentation-source-brand/documentation-source-brand.service";
import {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY} from "@/modules/requirements-review/ui/blocks/requirements-review-scope-switcher";
import {RequirementsReviewRelatedTaskContent} from "@/modules/requirements-review/ui/items/requirements-review-related-task-content";
import {sanitizeExternalHref} from "@/shared/security/url/safe-url";

import type {RequirementsReviewRelatedTaskListProps} from "../types/types";

/**
 * Рендерит связанные Tracker-задачи в правом сайдбаре review.
 */
export function RequirementsReviewRelatedTaskList(
  props: RequirementsReviewRelatedTaskListProps,
) {
  const trackerBrandAsset = resolveDocumentationSourceBrandAsset("tracker");

  if (props.relatedTasks.length === 0) {
    return (
      <Text
        as="span"
        variant="body-1"
        color="secondary"
        className="requirements-review-scope-switcher__meta-empty"
      >
        {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.relatedTasksEmptyLabel}
      </Text>
    );
  }

  return (
    <div className="requirements-review-scope-switcher__related-tasks">
      {props.relatedTasks.map((task) => {
        const content = (
          <>
            <RequirementsReviewRelatedTaskContent
              taskKey={task.key}
              taskTitle={task.title}
              trackerBrandAsset={trackerBrandAsset}
            />
          </>
        );
        const safeHref = sanitizeExternalHref(task.href);

        return safeHref ? (
          <a
            key={task.key}
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.openRelatedTaskAriaLabelPrefix} ${task.key}`}
            className="requirements-review-scope-switcher__related-task requirements-review-scope-switcher__related-task--link"
          >
            {content}
          </a>
        ) : (
          <div
            key={task.key}
            className="requirements-review-scope-switcher__related-task requirements-review-scope-switcher__related-task--static"
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}
