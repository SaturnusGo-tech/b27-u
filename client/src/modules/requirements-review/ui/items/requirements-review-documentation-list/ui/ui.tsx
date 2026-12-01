import {Xmark} from "@gravity-ui/icons";
import {Icon, Text} from "@gravity-ui/uikit";
import {useState} from "react";

import {resolveDocumentationSourceBrandAsset} from "@/modules/analysis-create/service/documentation-source-brand/documentation-source-brand.service";
import type {RequirementsReviewScopeDocumentationLink} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";
import {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY} from "@/modules/requirements-review/ui/blocks/requirements-review-scope-switcher";

import type {RequirementsReviewDocumentationListProps} from "../types/types";

/**
 * Рендерит список документации в правом сайдбаре review.
 */
export function RequirementsReviewDocumentationList(
  props: RequirementsReviewDocumentationListProps,
) {
  const [activeDocumentation, setActiveDocumentation] =
    useState<RequirementsReviewScopeDocumentationLink | null>(null);

  if (props.documentationLinks.length === 0) {
    return (
      <Text
        as="span"
        variant="body-1"
        color="secondary"
        className="requirements-review-scope-switcher__meta-empty"
      >
        {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.documentationEmptyLabel}
      </Text>
    );
  }

  return (
    <>
      <div className="requirements-review-scope-switcher__documents">
        {props.documentationLinks.map((documentation) => {
          const content = (
            <>
              <DocumentationThumbnail documentation={documentation} />

              <span className="requirements-review-scope-switcher__document-copy">
                <Text
                  as="span"
                  variant="body-1"
                  className="requirements-review-scope-switcher__document-title"
                >
                  {documentation.title}
                </Text>

                <Text
                  as="span"
                  variant="caption-2"
                  color="secondary"
                  className="requirements-review-scope-switcher__document-url"
                >
                  {documentation.documentationUrl}
                </Text>
              </span>
            </>
          );

          return (
            <button
              key={`${documentation.sourceKind}|${documentation.documentationUrl}`}
              type="button"
              onClick={() => setActiveDocumentation(documentation)}
              aria-label={`${REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.openDocumentationAriaLabelPrefix} ${documentation.title}`}
              className="requirements-review-scope-switcher__document-link"
            >
              {content}
            </button>
          );
        })}
      </div>

      {activeDocumentation ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="requirements-review-scope-switcher-reader-title"
          className="requirements-review-scope-switcher__reader-overlay"
        >
          <button
            type="button"
            aria-label="Закрыть просмотр документа"
            className="requirements-review-scope-switcher__reader-backdrop"
            onClick={() => setActiveDocumentation(null)}
          />

          <div className="requirements-review-scope-switcher__reader-dialog">
            <header className="requirements-review-scope-switcher__reader-header">
              <span className="requirements-review-scope-switcher__reader-heading">
                <Text
                  id="requirements-review-scope-switcher-reader-title"
                  as="span"
                  variant="subheader-2"
                  className="requirements-review-scope-switcher__reader-title"
                >
                  {activeDocumentation.title}
                </Text>

                <Text
                  as="span"
                  variant="caption-2"
                  color="secondary"
                  className="requirements-review-scope-switcher__reader-url"
                >
                  {activeDocumentation.documentationUrl}
                </Text>
              </span>

              <button
                type="button"
                aria-label="Закрыть просмотр документа"
                className="requirements-review-scope-switcher__reader-close"
                onClick={() => setActiveDocumentation(null)}
              >
                <Icon data={Xmark} size={18} />
              </button>
            </header>

            <iframe
              src={activeDocumentation.readerUrl}
              title={activeDocumentation.title}
              className="requirements-review-scope-switcher__reader-frame"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

function DocumentationThumbnail(props: {
  documentation: RequirementsReviewScopeDocumentationLink;
}) {
  const asset = props.documentation.isFileLike
    ? null
    : resolveDocumentationSourceBrandAsset(props.documentation.sourceKind);

  if (props.documentation.previewImageUrl) {
    return (
      <img
        alt=""
        aria-hidden="true"
        src={props.documentation.previewImageUrl}
        className="requirements-review-scope-switcher__document-preview"
      />
    );
  }

  if (asset) {
    return (
      <img
        alt=""
        aria-hidden="true"
        src={asset}
        className="requirements-review-scope-switcher__document-logo"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="requirements-review-scope-switcher__document-file-badge"
    >
      {fileBadge(props.documentation)}
    </span>
  );
}

function fileBadge(documentation: RequirementsReviewScopeDocumentationLink): string {
  const extension = documentation.fileExtension?.toUpperCase();

  if (!extension) {
    return "DOC";
  }

  if (extension === "JPEG") {
    return "JPG";
  }

  return extension.slice(0, 4);
}
