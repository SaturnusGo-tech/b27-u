import {Text} from "@gravity-ui/uikit";

import "@/modules/requirements-review/styles/requirements-review-scope-switcher-shell/requirements-review-scope-switcher-shell.css";
import "@/modules/requirements-review/styles/requirements-review-scope-switcher-control/requirements-review-scope-switcher-control.css";
import "@/modules/requirements-review/styles/requirements-review-scope-switcher-documents/requirements-review-scope-switcher-documents.css";
import "@/modules/requirements-review/styles/requirements-review-scope-switcher-related-tasks/requirements-review-scope-switcher-related-tasks.css";
import {RequirementsReviewAgentModeStatus} from "@/modules/requirements-review/ui/items/requirements-review-agent-mode-status";
import {RequirementsReviewDocumentationList} from "@/modules/requirements-review/ui/items/requirements-review-documentation-list";
import {RequirementsReviewRelatedTaskList} from "@/modules/requirements-review/ui/items/requirements-review-related-task-list";
import {RequirementsReviewScopeBuildInfo} from "@/modules/requirements-review/ui/items/requirements-review-scope-build-info";
import {RequirementsReviewScopeOptions} from "@/modules/requirements-review/ui/items/requirements-review-scope-options";

import {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY} from "../constants/constants";
import type {RequirementsReviewScopeSwitcherProps} from "../types/types";

/**
 * Рендерит постоянный сайдбар контекста review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function RequirementsReviewScopeSwitcher(
  props: RequirementsReviewScopeSwitcherProps,
) {
  const activeOption =
    props.options.find((option) => option.scopeId === props.activeScopeId) ??
    props.options[0];

  return (
    <aside className="requirements-review-scope-switcher">
      <header className="requirements-review-scope-switcher__header">
        <div className="requirements-review-scope-switcher__title-row">
          <Text
            as="h2"
            variant="subheader-2"
            className="requirements-review-scope-switcher__title"
          >
            {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.title}
          </Text>

          <RequirementsReviewScopeBuildInfo
            reviewModeLabel={props.reviewModeLabel}
            selectedTemplateTitle={props.selectedTemplateTitle}
          />
        </div>

        {activeOption?.trackerTitle ? (
          <Text
            as="p"
            variant="body-1"
            color="secondary"
            className="requirements-review-scope-switcher__active-title"
          >
            {activeOption.trackerTitle}
          </Text>
        ) : null}
      </header>

      <RequirementsReviewScopeOptions
        activeScopeId={props.activeScopeId}
        options={props.options}
        onScopeChange={props.onScopeChange}
      />

      <div className="requirements-review-scope-switcher__meta">
        <section className="requirements-review-scope-switcher__meta-section">
          <Text
            as="h3"
            variant="caption-2"
            color="secondary"
            className="requirements-review-scope-switcher__meta-label"
          >
            {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.documentationLabel}
          </Text>

          <RequirementsReviewDocumentationList
            documentationLinks={props.context.documentationLinks}
          />
        </section>

        <section className="requirements-review-scope-switcher__meta-section">
          <Text
            as="h3"
            variant="caption-2"
            color="secondary"
            className="requirements-review-scope-switcher__meta-label"
          >
            {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.relatedTasksLabel}
          </Text>

          <RequirementsReviewRelatedTaskList
            relatedTasks={props.context.relatedTasks}
          />
        </section>

        <section className="requirements-review-scope-switcher__meta-section">
          <Text
            as="h3"
            variant="caption-2"
            color="secondary"
            className="requirements-review-scope-switcher__meta-label"
          >
            {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.agentModeLabel}
          </Text>

          <RequirementsReviewAgentModeStatus agentMode={props.agentMode} />
        </section>
      </div>
    </aside>
  );
}
