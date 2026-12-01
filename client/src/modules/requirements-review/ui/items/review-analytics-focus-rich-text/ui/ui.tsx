import {parseReviewAnalyticsFocusRichText} from "@/modules/requirements-review/service";
import type {ReviewAnalyticsFocusRichTextSegment} from "@/modules/requirements-review/domain";
import "@/modules/requirements-review/styles/review-analytics-focus-rich-text/review-analytics-focus-rich-text.css";
import {sanitizeExternalHref} from "@/shared/security/url/safe-url";
import type {ReactElement, ReactNode} from "react";

import type {ReviewAnalyticsFocusRichTextProps} from "../types/types";

const INLINE_MARKDOWN_PATTERN =
  /(\[([^\]]+)\]\((https?:\/\/[^\s)]+)\))|(`([^`]+)`)|(\*\*([^*]+)\*\*)|(__([^_]+)__)|(https?:\/\/[^\s<>"')\]]+)/giu;

export function ReviewAnalyticsFocusRichText(
  props: ReviewAnalyticsFocusRichTextProps,
) {
  const segments = parseReviewAnalyticsFocusRichText(props.text);
  const tone = props.tone ?? "primary";

  if (segments.length === 0) {
    const fallbackText = props.text.replace(/\s+/g, " ").trim();

    return fallbackText ? (
      <div className={`review-analytics-focus-rich-text review-analytics-focus-rich-text--${tone}`}>
        <p className="review-analytics-focus-rich-text__paragraph">
          {fallbackText}
        </p>
      </div>
    ) : null;
  }

  return (
    <div className={`review-analytics-focus-rich-text review-analytics-focus-rich-text--${tone}`}>
      {segments.map((segment) => renderSegment(segment))}
    </div>
  );
}

function renderSegment(segment: ReviewAnalyticsFocusRichTextSegment) {
  if (segment.kind === "heading") {
    const HeadingTag = resolveHeadingTag(segment.level);

    return (
      <HeadingTag
        className={`review-analytics-focus-rich-text__heading review-analytics-focus-rich-text__heading--${segment.level}`}
        key={segment.id}
      >
        {renderInlineMarkdown(segment.text)}
      </HeadingTag>
    );
  }

  if (segment.kind === "list") {
    const ListTag = segment.ordered ? "ol" : "ul";

    return (
      <ListTag className="review-analytics-focus-rich-text__list" key={segment.id}>
        {segment.items.map((item, index) => (
          <li key={`${segment.id}:item:${index}`}>
            {renderInlineMarkdown(item)}
          </li>
        ))}
      </ListTag>
    );
  }

  if (segment.kind === "blockquote") {
    return (
      <blockquote
        className="review-analytics-focus-rich-text__blockquote"
        key={segment.id}
      >
        {renderInlineMarkdown(segment.text)}
      </blockquote>
    );
  }

  if (segment.kind === "code") {
    return (
      <pre className="review-analytics-focus-rich-text__codeblock" key={segment.id}>
        <code>{segment.text}</code>
      </pre>
    );
  }

  if (segment.kind === "rule") {
    return (
      <span
        aria-hidden="true"
        className="review-analytics-focus-rich-text__rule"
        key={segment.id}
      />
    );
  }

  if (segment.kind === "table") {
    return (
      <div className="review-analytics-focus-rich-text__table-scroll" key={segment.id}>
        <table className="review-analytics-focus-rich-text__table">
          {segment.caption ? (
            <caption className="review-analytics-focus-rich-text__table-caption">
              {renderInlineMarkdown(segment.caption)}
            </caption>
          ) : null}

          {segment.columns.length > 0 ? (
            <thead>
              <tr>
                {segment.columns.map((column, index) => (
                  <th key={`${segment.id}:header:${index}`} scope="col">
                    {renderInlineMarkdown(column)}
                  </th>
                ))}
              </tr>
            </thead>
          ) : null}

          <tbody>
            {segment.rows.map((row, rowIndex) => (
              <tr key={`${segment.id}:row:${rowIndex}`}>
                {row.map((cell, cellIndex) => (
                  <td key={`${segment.id}:row:${rowIndex}:cell:${cellIndex}`}>
                    {renderInlineMarkdown(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <p className="review-analytics-focus-rich-text__paragraph" key={segment.id}>
      {renderInlineMarkdown(segment.text)}
    </p>
  );
}

function renderInlineMarkdown(value: string): ReactNode {
  const nodes: ReactNode[] = [];
  const normalized = value.replace(/\s+/g, " ").trim();
  let cursor = 0;

  INLINE_MARKDOWN_PATTERN.lastIndex = 0;

  for (const match of normalized.matchAll(INLINE_MARKDOWN_PATTERN)) {
    const index = match.index ?? 0;

    if (index > cursor) {
      nodes.push(normalized.slice(cursor, index));
    }

    const [matched] = match;
    const markdownLinkLabel = match[2];
    const markdownLinkUrl = match[3];
    const inlineCode = match[5];
    const boldAsterisk = match[7];
    const boldUnderscore = match[9];
    const rawUrl = match[10];

    if (markdownLinkLabel && markdownLinkUrl) {
      nodes.push(renderInlineLink(markdownLinkUrl, markdownLinkLabel, index));
    } else if (inlineCode) {
      nodes.push(
        <code className="review-analytics-focus-rich-text__inline-code" key={`code-${index}`}>
          {inlineCode}
        </code>,
      );
    } else if (boldAsterisk || boldUnderscore) {
      nodes.push(
        <strong key={`strong-${index}`}>
          {renderInlineMarkdown(boldAsterisk ?? boldUnderscore ?? "")}
        </strong>,
      );
    } else if (rawUrl) {
      nodes.push(renderInlineLink(rawUrl, formatUrlLabel(rawUrl), index));
    } else {
      nodes.push(matched);
    }

    cursor = index + matched.length;
  }

  if (cursor < normalized.length) {
    nodes.push(normalized.slice(cursor));
  }

  return nodes.length > 0 ? nodes : normalized;
}

function renderInlineLink(
  url: string,
  label: ReactNode,
  index: number,
): ReactElement {
  const safeUrl = sanitizeExternalHref(url);

  if (!safeUrl) {
    return <span key={`${url}-${index}`}>{label}</span>;
  }

  return (
    <a
      className="review-analytics-focus-rich-text__inline-link"
      href={safeUrl}
      key={`${url}-${index}`}
      rel="noopener noreferrer"
      target="_blank"
    >
      {label}
    </a>
  );
}

function resolveHeadingTag(
  level: 1 | 2 | 3 | 4,
): "h3" | "h4" | "h5" | "h6" {
  if (level === 1) {
    return "h3";
  }

  if (level === 2) {
    return "h4";
  }

  if (level === 3) {
    return "h5";
  }

  return "h6";
}

function formatUrlLabel(value: string): string {
  try {
    const url = new URL(value);
    const path = decodeURIComponent(url.pathname).replace(/\/$/, "");

    return `${url.hostname}${path && path !== "/" ? path : ""}`;
  } catch {
    return value;
  }
}
