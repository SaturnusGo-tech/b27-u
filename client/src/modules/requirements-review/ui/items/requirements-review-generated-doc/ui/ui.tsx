import {FileText, Xmark} from "@gravity-ui/icons";
import {Icon, Text} from "@gravity-ui/uikit";
import {useEffect, useState} from "react";

import "@/modules/requirements-review/styles/requirements-review-generated-doc/requirements-review-generated-doc.css";
import {ReviewAnalyticsFocusRichText} from "@/modules/requirements-review/ui/items/review-analytics-focus-rich-text";
import {sanitizeExternalHref} from "@/shared/security/url/safe-url";

import type {RequirementsReviewGeneratedDocProps} from "../types/types";

const COPY = {
  subtitle: "Сгенерировано Совой",
  openAriaPrefix: "Открыть документацию",
  close: "Закрыть документацию",
  wikiLink: "Открыть в Wiki",
  generatedPrefix: "Сгенерировано",
  emptyBody: "Документ пуст.",
} as const;

/**
 * Рендерит сгенерированную Совой документацию в сайдбаре review требований.
 * Открывает читаемый попап с markdown-разметкой вместо «сырого» вложения.
 */
export function RequirementsReviewGeneratedDoc(
  props: RequirementsReviewGeneratedDocProps,
) {
  const {document: doc} = props;
  const [isOpen, setIsOpen] = useState(false);

  const generatedLabel = formatGeneratedAt(doc.generatedAt);
  const wikiHref = sanitizeExternalHref(doc.wikiUrl);
  const hasBody = doc.bodyMarkdown.trim().length > 0;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className="requirements-review-generated-doc__entry"
        aria-label={`${COPY.openAriaPrefix}: ${doc.title}`}
        onClick={() => setIsOpen(true)}
      >
        <span
          className="requirements-review-generated-doc__entry-badge"
          aria-hidden="true"
        >
          <Icon data={FileText} size={16} />
        </span>

        <span className="requirements-review-generated-doc__entry-copy">
          <Text
            as="span"
            variant="body-1"
            className="requirements-review-generated-doc__entry-title"
          >
            {doc.title}
          </Text>

          <Text
            as="span"
            variant="caption-2"
            color="secondary"
            className="requirements-review-generated-doc__entry-subtitle"
          >
            {COPY.subtitle}
          </Text>
        </span>
      </button>

      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="requirements-review-generated-doc-title"
          className="requirements-review-generated-doc__overlay"
        >
          <button
            type="button"
            aria-label={COPY.close}
            className="requirements-review-generated-doc__backdrop"
            onClick={() => setIsOpen(false)}
          />

          <div className="requirements-review-generated-doc__dialog">
            <header className="requirements-review-generated-doc__header">
              <span
                className="requirements-review-generated-doc__header-badge"
                aria-hidden="true"
              >
                <Icon data={FileText} size={18} />
              </span>

              <span className="requirements-review-generated-doc__header-copy">
                <Text
                  id="requirements-review-generated-doc-title"
                  as="span"
                  variant="subheader-2"
                  className="requirements-review-generated-doc__title"
                >
                  {doc.title}
                </Text>

                <span className="requirements-review-generated-doc__meta">
                  <Text as="span" variant="caption-2" color="secondary">
                    {COPY.generatedPrefix}: {generatedLabel}
                  </Text>

                  {wikiHref ? (
                    <a
                      className="requirements-review-generated-doc__wiki-link"
                      href={wikiHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {COPY.wikiLink}
                    </a>
                  ) : null}
                </span>
              </span>

              <button
                type="button"
                aria-label={COPY.close}
                className="requirements-review-generated-doc__close"
                onClick={() => setIsOpen(false)}
              >
                <Icon data={Xmark} size={18} />
              </button>
            </header>

            <div className="requirements-review-generated-doc__body">
              {hasBody ? (
                <article className="requirements-review-generated-doc__reading">
                  <ReviewAnalyticsFocusRichText text={doc.bodyMarkdown} />
                </article>
              ) : (
                <Text
                  as="p"
                  variant="body-1"
                  color="secondary"
                  className="requirements-review-generated-doc__empty"
                >
                  {COPY.emptyBody}
                </Text>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function formatGeneratedAt(generatedAt: string): string {
  const date = new Date(generatedAt);

  if (Number.isNaN(date.getTime())) {
    return "Дата генерации недоступна";
  }

  return new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}
