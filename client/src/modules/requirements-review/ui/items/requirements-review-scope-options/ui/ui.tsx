import {Text} from "@gravity-ui/uikit";

import {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY} from "@/modules/requirements-review/ui/blocks/requirements-review-scope-switcher";

import type {RequirementsReviewScopeOptionsProps} from "../types/types";

/**
 * Рендерит переключение контуров review в permanent-sidebar формате без чекбокс-семантики.
 */
export function RequirementsReviewScopeOptions(
  props: RequirementsReviewScopeOptionsProps,
) {
  return (
    <div className="requirements-review-scope-switcher__control-shell">
      <div className="requirements-review-scope-switcher__control" role="list">
        {props.options.map((option) => {
          const isActive = option.scopeId === props.activeScopeId;

          return (
            <button
              key={option.scopeId}
              type="button"
              role="listitem"
              aria-pressed={isActive}
              className={`requirements-review-scope-switcher__option-row${
                isActive
                  ? " requirements-review-scope-switcher__option-row--active"
                  : ""
              }`}
              onClick={() => props.onScopeChange(option.scopeId)}
            >
              <span className="requirements-review-scope-switcher__option-copy">
                <Text
                  as="span"
                  variant="body-2"
                  className="requirements-review-scope-switcher__option-key"
                >
                  {option.trackerKey}
                </Text>

                <Text
                  as="span"
                  variant="caption-2"
                  color="secondary"
                  className="requirements-review-scope-switcher__option-meta"
                >
                  {option.documentationCount > 0
                    ? `${REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.documentsPrefix} ${option.documentationCount}`
                    : REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.noDocumentsLabel}
                </Text>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
