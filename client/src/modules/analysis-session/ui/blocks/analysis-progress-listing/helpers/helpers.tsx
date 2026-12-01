import {ChevronRight, CircleQuestion} from "@gravity-ui/icons";
import {Icon, Popover, Text} from "@gravity-ui/uikit";
import type {TableColumnConfig} from "@gravity-ui/uikit";
import {AlertTriangle, Check, X} from "lucide-react";
import {useEffect, useId, useState} from "react";
import {createPortal} from "react-dom";
import type {CSSProperties, ReactElement, ReactNode} from "react";

import {resolveDocumentationSourceBrandAsset} from "@/modules/analysis-create/service/documentation-source-brand/documentation-source-brand.service";
import {
  ANALYSIS_PROGRESS_STAGE_FILTER_ALL,
  ANALYSIS_PROGRESS_STATUS_FILTER_ALL,
  ANALYSIS_STAGE_LABELS,
} from "@/modules/analysis-session/constants";
import type {AnalysisStage} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";
import type {
  ProgressEvent,
  ProgressEventStageFilter,
  ProgressEventStatus,
  ProgressEventStatusFilter,
} from "@/modules/analysis-session/domain/progress-event/progress-event.types";
import {ProgressEventDiagnosticActions} from "@/modules/analysis-session/ui/items/progress-event-diagnostic-actions";
import {buildApiUrl} from "@/shared/config/api-base-url/api-base-url";
import {sanitizeExternalHref} from "@/shared/security/url/safe-url";

type ProgressActionItemStatus =
  | "pending"
  | "running"
  | "completed"
  | "warning"
  | "failed"
  | "cancelled";

type ProgressActionItem = Readonly<{
  title: string;
  detail: string | null;
  status: ProgressActionItemStatus | null;
  kind: string | null;
}>;

type VlmProgressDetails = Readonly<{
  observation: string;
  ocrText: string | null;
  fileName: string | null;
  imageUrl: string | null;
  imageMimeType: string | null;
  taskKey: string | null;
  visualSourceType: string | null;
  sourceContextLabel: string | null;
  sourceContextText: string | null;
}>;

const PROGRESS_EVENT_STATUSES: readonly ProgressEventStatus[] = [
  "info",
  "started",
  "completed",
  "warning",
  "failed",
  "cancelled",
];

const ANALYSIS_STAGES: readonly AnalysisStage[] = [
  "session_created",
  "request_validated",
  "references_normalized",
  "tracker_acquisition",
  "documentation_acquisition",
  "context_assembly",
  "requirements_review",
  "test_cases_generation",
  "output_validation",
  "persistence",
  "finished",
];

const TRACKER_BRAND_ASSET = resolveDocumentationSourceBrandAsset("tracker");

export const ANALYSIS_PROGRESS_LISTING_COLUMNS: TableColumnConfig<ProgressEvent>[] = [
  {
    id: "sequence",
    name: "№",
    width: 88,
    template: (event: ProgressEvent) => (
      <span className="analysis-progress-listing__sequence">#{event.sequence}</span>
    ),
  },
  {
    id: "status",
    name: "Статус",
    width: 96,
    align: "center",
    template: (event: ProgressEvent) => renderProgressEventStatus(event),
  },
  {
    id: "message",
    name: "Событие",
    width: 344,
    template: (event: ProgressEvent) => renderProgressEventCopy(event),
  },
  {
    id: "stage",
    name: "Этап",
    primary: true,
    template: (event: ProgressEvent) => renderProgressEventStage(event),
  },
  {
    id: "timestamp",
    name: "Время",
    width: 128,
    align: "end",
    template: (event: ProgressEvent) => (
      <span className="analysis-progress-listing__timestamp">
        {formatProgressEventTimestamp(event.timestamp)}
      </span>
    ),
  },
  {
    id: "diagnostics",
    name: "",
    width: 48,
    align: "center",
    template: (event: ProgressEvent) => (
      <span className="analysis-progress-listing__event-actions">
        <ProgressEventDiagnosticActions event={event} />
      </span>
    ),
  },
];

/**
 * Определяет `Progress Status Filter` для повторного использования внутри экрана хода анализа и live-прогресса.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function resolveProgressStatusFilter(
  values: readonly string[],
): ProgressEventStatusFilter {
  const [value] = values;

  if (!value || value === ANALYSIS_PROGRESS_STATUS_FILTER_ALL) {
    return ANALYSIS_PROGRESS_STATUS_FILTER_ALL;
  }

  return isProgressEventStatus(value)
    ? value
    : ANALYSIS_PROGRESS_STATUS_FILTER_ALL;
}

function renderProgressEventStatus(event: ProgressEvent): ReactElement {
  const actionItems = resolveProgressActionItems(event);

  return (
    <div
      className={`analysis-progress-listing__status-timeline ${
        actionItems.length > 1
          ? "analysis-progress-listing__status-timeline--multi"
          : "analysis-progress-listing__status-timeline--single"
      }`}
      aria-label={resolveProgressStatusTimelineLabel(event, actionItems)}
      role="list"
    >
      {actionItems.map((item, index) => {
        const status = resolveActionItemStatus(item, event, index, actionItems.length);
        return (
          <span
            key={`${event.sequence}-${index}-${item.title}`}
            className={`analysis-progress-listing__status-item analysis-progress-listing__status-item--${status}`}
            role="listitem"
            style={{
              "--analysis-progress-action-index": index,
            } as CSSProperties}
          >
            <span
              className="analysis-progress-listing__status-marker"
              aria-hidden="true"
            >
              {renderActionItemMarker(status)}
            </span>
          </span>
        );
      })}
    </div>
  );
}

function renderProgressEventCopy(event: ProgressEvent): ReactElement {
  const actionItems = resolveProgressActionItems(event);

  return (
    <div
      className={`analysis-progress-listing__event-list ${
        actionItems.length > 1
          ? "analysis-progress-listing__event-list--multi"
          : "analysis-progress-listing__event-list--single"
      }`}
      aria-label={event.message}
      role="list"
    >
      {actionItems.map((item, index) => (
        <div
          key={`${event.sequence}-${index}-${item.title}`}
          className="analysis-progress-listing__event-item"
          role="listitem"
          style={{
            "--analysis-progress-action-index": index,
          } as CSSProperties}
        >
          <Text
            as="span"
            variant="body-1"
            className="analysis-progress-listing__event-title"
          >
            {item.title}
          </Text>
          {item.detail ? (
            <ProgressEventMarkdownText
              value={item.detail}
              className="analysis-progress-listing__event-detail-markdown"
            />
          ) : null}
        </div>
      ))}
      <ProgressEventVlmImagePreview event={event} />
    </div>
  );
}

function renderProgressEventStage(event: ProgressEvent): ReactElement {
  const stageLabel = readString(event.payload?.stageLabel) ?? ANALYSIS_STAGE_LABELS[event.stage];

  return (
    <span className="analysis-progress-listing__stage">
      <span className="analysis-progress-listing__stage-label">
        {stageLabel}
      </span>
      <ProgressEventVlmDetailsHelp event={event} />
    </span>
  );
}

export function ProgressEventVlmDetailsHelp(props: Readonly<{
  event: ProgressEvent;
}>): ReactElement | null {
  const vlmDetails = resolveVlmProgressDetails(props.event);

  if (!vlmDetails) return null;

  return (
    <Popover
      placement={["left", "top", "bottom"]}
      offset={12}
      hasArrow
      openDelay={120}
      closeDelay={120}
      enableSafePolygon
      className="analysis-progress-listing__vlm-popover"
      content={<VlmProgressPopoverContent details={vlmDetails} />}
    >
      <button
        type="button"
        className="analysis-progress-listing__vlm-help"
        aria-label="Показать полный результат визуального анализа"
      >
        <Icon data={CircleQuestion} size={16} />
      </button>
    </Popover>
  );
}

export function ProgressEventVlmImagePreview(props: Readonly<{
  event: ProgressEvent;
  className?: string;
}>): ReactElement | null {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const lightboxTitleId = useId();
  const vlmDetails = resolveVlmProgressDetails(props.event);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen]);

  if (!vlmDetails?.imageUrl) return null;

  const src = resolveProgressAssetUrl(vlmDetails.imageUrl);
  if (!src) return null;

  const caption = [
    vlmDetails.visualSourceType
      ? formatVisualSourceType(vlmDetails.visualSourceType)
      : "VLM-изображение",
    vlmDetails.taskKey,
  ].filter(Boolean).join(" · ");

  const className = [
    "analysis-progress-listing__vlm-image-preview",
    props.className,
  ].filter(Boolean).join(" ");

  return (
    <>
      <figure className={className}>
        <button
          type="button"
          className="analysis-progress-listing__vlm-image-link"
          aria-label="Открыть изображение VLM"
          onClick={() => setIsLightboxOpen(true)}
        >
          <img
            src={src}
            alt={caption || "VLM-изображение"}
            loading="lazy"
            className="analysis-progress-listing__vlm-image"
          />
        </button>
        {caption ? (
          <figcaption className="analysis-progress-listing__vlm-image-caption">
            {caption}
          </figcaption>
        ) : null}
      </figure>

      {isLightboxOpen && typeof document !== "undefined"
        ? createPortal(
            <div
              className="analysis-progress-listing__vlm-lightbox"
              role="dialog"
              aria-modal="true"
              aria-labelledby={lightboxTitleId}
              onMouseDown={() => setIsLightboxOpen(false)}
            >
              <div
                className="analysis-progress-listing__vlm-lightbox-panel"
                onMouseDown={(event) => event.stopPropagation()}
              >
                <div className="analysis-progress-listing__vlm-lightbox-header">
                  <Text
                    as="h2"
                    variant="subheader-2"
                    className="analysis-progress-listing__vlm-lightbox-title"
                    id={lightboxTitleId}
                  >
                    {caption || "VLM-изображение"}
                  </Text>

                  <button
                    type="button"
                    className="analysis-progress-listing__vlm-lightbox-close"
                    aria-label="Закрыть изображение"
                    onClick={() => setIsLightboxOpen(false)}
                  >
                    <X aria-hidden="true" size={18} strokeWidth={2.3} />
                  </button>
                </div>

                <div className="analysis-progress-listing__vlm-lightbox-frame">
                  <img
                    src={src}
                    alt={caption || "VLM-изображение"}
                    className="analysis-progress-listing__vlm-lightbox-image"
                  />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

function VlmProgressPopoverContent(props: Readonly<{
  details: VlmProgressDetails;
}>): ReactElement {
  const trackerUrl = props.details.taskKey
    ? buildTrackerTaskUrl(props.details.taskKey)
    : null;
  const sourceLabel = props.details.taskKey ?? "Источник Tracker";

  return (
    <div className="analysis-progress-listing__vlm-popover-content">
      {trackerUrl ? (
        <a
          href={trackerUrl}
          target="_blank"
          rel="noreferrer"
          className="analysis-progress-listing__vlm-source-card analysis-progress-listing__vlm-source-card--link"
        >
          {renderVlmSourceCardContent(sourceLabel)}
        </a>
      ) : (
        <div className="analysis-progress-listing__vlm-source-card">
          {renderVlmSourceCardContent(sourceLabel)}
        </div>
      )}

      <div className="analysis-progress-listing__vlm-summary">
        <Text
          as="span"
          variant="subheader-2"
          className="analysis-progress-listing__vlm-popover-title"
        >
          Визуальный вывод агента
        </Text>

        <div className="analysis-progress-listing__vlm-popover-badges">
          {props.details.visualSourceType ? (
            <span className="analysis-progress-listing__vlm-popover-badge">
              {formatVisualSourceType(props.details.visualSourceType)}
            </span>
          ) : null}
        </div>
      </div>

      {props.details.sourceContextText ? (
        <div className="analysis-progress-listing__vlm-popover-section">
          <Text
            as="span"
            variant="caption-2"
            color="secondary"
            className="analysis-progress-listing__vlm-section-label"
          >
            {props.details.sourceContextLabel
              ? `Текст рядом: ${props.details.sourceContextLabel}`
              : "Текст рядом с изображением"}
          </Text>
          <ProgressEventMarkdownText
            value={props.details.sourceContextText}
            className="analysis-progress-listing__vlm-markdown--context"
          />
        </div>
      ) : null}

      <div className="analysis-progress-listing__vlm-popover-section">
        <Text
          as="span"
          variant="caption-2"
          color="secondary"
          className="analysis-progress-listing__vlm-section-label"
        >
          Что распознала VLM
        </Text>
        <ProgressEventMarkdownText
          value={props.details.observation}
          className="analysis-progress-listing__vlm-markdown--observation"
        />
      </div>

      {props.details.ocrText ? (
        <div className="analysis-progress-listing__vlm-popover-section">
          <Text
            as="span"
            variant="caption-2"
            color="secondary"
            className="analysis-progress-listing__vlm-section-label"
          >
            OCR-текст
          </Text>
          <ProgressEventMarkdownText
            value={props.details.ocrText}
            className="analysis-progress-listing__vlm-markdown--ocr"
          />
        </div>
      ) : null}
    </div>
  );
}

function renderVlmSourceCardContent(sourceLabel: string): ReactElement {
  return (
    <>
      <span
        aria-hidden="true"
        className="analysis-progress-listing__vlm-source-brand"
      >
        {TRACKER_BRAND_ASSET ? (
          <img
            alt=""
            src={TRACKER_BRAND_ASSET}
            className="analysis-progress-listing__vlm-source-logo"
          />
        ) : (
          <span className="analysis-progress-listing__vlm-source-fallback">
            T
          </span>
        )}
      </span>

      <span className="analysis-progress-listing__vlm-source-copy">
        <Text
          as="span"
          variant="caption-2"
          color="secondary"
          className="analysis-progress-listing__vlm-source-type"
        >
          Tracker
        </Text>
        <Text
          as="span"
          variant="body-2"
          className="analysis-progress-listing__vlm-source-key"
        >
          {sourceLabel}
        </Text>
      </span>

      <Icon
        data={ChevronRight}
        size={16}
        className="analysis-progress-listing__vlm-source-chevron"
      />
    </>
  );
}

type MarkdownBlock =
  | Readonly<{kind: "paragraph"; text: string}>
  | Readonly<{kind: "heading"; level: 1 | 2 | 3 | 4; text: string}>
  | Readonly<{kind: "unorderedList"; items: readonly string[]}>
  | Readonly<{kind: "orderedList"; items: readonly string[]}>
  | Readonly<{kind: "blockquote"; text: string}>
  | Readonly<{kind: "code"; text: string}>
  | Readonly<{
      kind: "table";
      header: readonly string[];
      rows: readonly (readonly string[])[];
    }>
  | Readonly<{kind: "rule"}>;

type ProgressEventMarkdownTextProps = Readonly<{
  value: string;
  className?: string;
}>;

const MARKDOWN_URL_PATTERN = /(https?:\/\/[^\s<>"')\]]+)/i;

export function ProgressEventMarkdownText(
  props: ProgressEventMarkdownTextProps,
): ReactElement {
  const blocks = parseMarkdownBlocks(props.value);
  const className = [
    "analysis-progress-listing__vlm-markdown",
    props.className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      {blocks.length > 0 ? (
        renderMarkdownBlocks(blocks)
      ) : (
        <p className="analysis-progress-listing__vlm-paragraph">
          Нет текстового описания.
        </p>
      )}
    </div>
  );
}

function renderMarkdownBlocks(blocks: readonly MarkdownBlock[]): ReactNode {
  return blocks.map((block, index) => {
    if (block.kind === "heading") {
      const HeadingTag = resolveMarkdownHeadingTag(block.level);
      return (
        <HeadingTag
          key={`heading-${index}`}
          className={`analysis-progress-listing__vlm-heading analysis-progress-listing__vlm-heading--${block.level}`}
        >
          {renderInlineMarkdown(block.text)}
        </HeadingTag>
      );
    }

    if (block.kind === "unorderedList" || block.kind === "orderedList") {
      const ListTag = block.kind === "orderedList" ? "ol" : "ul";
      return (
        <ListTag key={`list-${index}`} className="analysis-progress-listing__vlm-list">
          {block.items.map((item, itemIndex) => (
            <li key={`list-item-${index}-${itemIndex}`}>
              {renderInlineMarkdown(item)}
            </li>
          ))}
        </ListTag>
      );
    }

    if (block.kind === "blockquote") {
      return (
        <blockquote
          key={`quote-${index}`}
          className="analysis-progress-listing__vlm-blockquote"
        >
          {renderInlineMarkdown(block.text)}
        </blockquote>
      );
    }

    if (block.kind === "code") {
      return (
        <pre
          key={`code-${index}`}
          className="analysis-progress-listing__vlm-codeblock"
        >
          <code>{block.text}</code>
        </pre>
      );
    }

    if (block.kind === "table") {
      return renderMarkdownTable(block, index);
    }

    if (block.kind === "rule") {
      return (
        <span
          key={`rule-${index}`}
          aria-hidden="true"
          className="analysis-progress-listing__vlm-rule"
        />
      );
    }

    return (
      <p key={`paragraph-${index}`} className="analysis-progress-listing__vlm-paragraph">
        {renderInlineMarkdown(block.text)}
      </p>
    );
  });
}

function renderMarkdownTable(
  block: Extract<MarkdownBlock, {kind: "table"}>,
  index: number,
): ReactElement {
  return (
    <div key={`table-${index}`} className="analysis-progress-listing__vlm-table-scroll">
      <table className="analysis-progress-listing__vlm-table">
        <thead>
          <tr>
            {block.header.map((cell, cellIndex) => (
              <th key={`table-head-${index}-${cellIndex}`} scope="col">
                {renderInlineMarkdown(cell)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={`table-row-${index}-${rowIndex}`}>
              {block.header.map((_, cellIndex) => (
                <td key={`table-cell-${index}-${rowIndex}-${cellIndex}`}>
                  {renderInlineMarkdown(row[cellIndex] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function parseMarkdownBlocks(value: string): MarkdownBlock[] {
  const normalized = normalizeMarkdownText(value);
  if (!normalized) return [];

  const lines = normalized.split("\n");
  const blocks: MarkdownBlock[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index] ?? "";
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    if (isMarkdownFenceLine(trimmed)) {
      const code = collectMarkdownCodeBlock(lines, index);
      blocks.push({kind: "code", text: code.text});
      index = code.nextIndex;
      continue;
    }

    if (isMarkdownRequestLine(trimmed)) {
      const request = collectMarkdownRequestBlock(lines, index);
      blocks.push({kind: "code", text: request.text});
      index = request.nextIndex;
      continue;
    }

    if (isMarkdownTableStart(lines, index)) {
      const table = collectMarkdownTable(lines, index);
      blocks.push({kind: "table", header: table.header, rows: table.rows});
      index = table.nextIndex;
      continue;
    }

    const heading = parseMarkdownHeading(trimmed);
    if (heading) {
      blocks.push(heading);
      index += 1;
      continue;
    }

    if (isMarkdownRule(trimmed)) {
      blocks.push({kind: "rule"});
      index += 1;
      continue;
    }

    if (isMarkdownQuoteLine(trimmed)) {
      const quote = collectMarkdownQuote(lines, index);
      blocks.push({kind: "blockquote", text: quote.text});
      index = quote.nextIndex;
      continue;
    }

    if (isMarkdownUnorderedListLine(trimmed)) {
      const list = collectMarkdownList(lines, index, "unorderedList");
      blocks.push({kind: "unorderedList", items: list.items});
      index = list.nextIndex;
      continue;
    }

    if (isMarkdownOrderedListLine(trimmed)) {
      const list = collectMarkdownList(lines, index, "orderedList");
      blocks.push({kind: "orderedList", items: list.items});
      index = list.nextIndex;
      continue;
    }

    const paragraph = collectMarkdownParagraph(lines, index);
    blocks.push({kind: "paragraph", text: paragraph.text});
    index = paragraph.nextIndex;
  }

  return blocks;
}

function collectMarkdownCodeBlock(
  lines: readonly string[],
  startIndex: number,
): Readonly<{text: string; nextIndex: number}> {
  const codeLines: string[] = [];
  let index = startIndex + 1;

  while (index < lines.length) {
    const line = lines[index] ?? "";
    if (isMarkdownFenceLine(line.trim())) {
      return {text: codeLines.join("\n").trimEnd(), nextIndex: index + 1};
    }

    codeLines.push(line);
    index += 1;
  }

  return {text: codeLines.join("\n").trimEnd(), nextIndex: index};
}

function collectMarkdownRequestBlock(
  lines: readonly string[],
  startIndex: number,
): Readonly<{text: string; nextIndex: number}> {
  const codeLines: string[] = [];
  let index = startIndex;

  while (index < lines.length) {
    const line = lines[index] ?? "";
    const trimmed = line.trim();

    if (!trimmed) break;
    if (
      index > startIndex &&
      isMarkdownBlockStart(lines, index) &&
      !isMarkdownRequestContinuationLine(trimmed)
    ) {
      break;
    }
    if (index > startIndex && !isMarkdownRequestContinuationLine(trimmed)) {
      break;
    }

    codeLines.push(line);
    index += 1;
  }

  return {text: codeLines.join("\n").trimEnd(), nextIndex: index};
}

function collectMarkdownTable(
  lines: readonly string[],
  startIndex: number,
): Readonly<{
  header: readonly string[];
  rows: readonly (readonly string[])[];
  nextIndex: number;
}> {
  const header = splitMarkdownTableRow(lines[startIndex] ?? "");
  const rows: string[][] = [];
  let index = startIndex + 2;

  while (index < lines.length) {
    const line = lines[index] ?? "";
    if (!isMarkdownTableRow(line)) break;

    const row = splitMarkdownTableRow(line);
    rows.push(normalizeMarkdownTableRow(row, header.length));
    index += 1;
  }

  return {header, rows, nextIndex: index};
}

function collectMarkdownQuote(
  lines: readonly string[],
  startIndex: number,
): Readonly<{text: string; nextIndex: number}> {
  const parts: string[] = [];
  let index = startIndex;

  while (index < lines.length) {
    const trimmed = (lines[index] ?? "").trim();
    if (!isMarkdownQuoteLine(trimmed)) break;
    parts.push(trimmed.replace(/^>\s?/, "").trim());
    index += 1;
  }

  return {text: parts.join(" ").trim(), nextIndex: index};
}

function collectMarkdownList(
  lines: readonly string[],
  startIndex: number,
  kind: "unorderedList" | "orderedList",
): Readonly<{items: readonly string[]; nextIndex: number}> {
  const items: string[] = [];
  let index = startIndex;

  while (index < lines.length) {
    const trimmed = (lines[index] ?? "").trim();
    const isCurrentKind =
      kind === "orderedList"
        ? isMarkdownOrderedListLine(trimmed)
        : isMarkdownUnorderedListLine(trimmed);

    if (!isCurrentKind) break;

    items.push(
      trimmed
        .replace(/^[-*•]\s+/, "")
        .replace(/^\d+[.)]\s+/, "")
        .trim(),
    );
    index += 1;
  }

  return {items, nextIndex: index};
}

function collectMarkdownParagraph(
  lines: readonly string[],
  startIndex: number,
): Readonly<{text: string; nextIndex: number}> {
  const parts: string[] = [];
  let index = startIndex;

  while (index < lines.length) {
    const line = lines[index] ?? "";
    const trimmed = line.trim();

    if (!trimmed) break;
    if (index > startIndex && isMarkdownBlockStart(lines, index)) break;

    parts.push(trimmed);
    index += 1;
  }

  return {text: parts.join(" ").trim(), nextIndex: index};
}

function renderInlineMarkdown(value: string): ReactNode {
  const normalized = normalizeInlineMarkdownText(value);
  const nodes: ReactNode[] = [];
  const pattern = /(\[([^\]]+)\]\((https?:\/\/[^\s)]+)\))|(`([^`]+)`)|(\*\*([^*]+)\*\*)|(__([^_]+)__)|(https?:\/\/[^\s<>"')\]]+)/gi;
  let cursor = 0;

  for (const match of normalized.matchAll(pattern)) {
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
      nodes.push(renderMarkdownLink(markdownLinkUrl, markdownLinkLabel, index));
    } else if (inlineCode) {
      nodes.push(
        <code
          key={`code-${index}`}
          className="analysis-progress-listing__vlm-inline-code"
        >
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
      nodes.push(renderMarkdownLink(rawUrl, formatUrlLabel(rawUrl), index));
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

function renderMarkdownLink(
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
      key={`${url}-${index}`}
      href={safeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="analysis-progress-listing__vlm-inline-link"
    >
      {label}
    </a>
  );
}

function parseMarkdownHeading(trimmed: string): MarkdownBlock | null {
  const match = trimmed.match(/^(#{1,4})\s+(.+?)\s*#*$/);
  if (!match) return null;

  return {
    kind: "heading",
    level: Math.min(match[1]?.length ?? 1, 4) as 1 | 2 | 3 | 4,
    text: match[2]?.trim() ?? "",
  };
}

function resolveMarkdownHeadingTag(
  level: 1 | 2 | 3 | 4,
): "h3" | "h4" | "h5" | "h6" {
  if (level === 1) return "h3";
  if (level === 2) return "h4";
  if (level === 3) return "h5";
  return "h6";
}

function isMarkdownBlockStart(lines: readonly string[], index: number): boolean {
  const trimmed = (lines[index] ?? "").trim();

  return (
    isMarkdownFenceLine(trimmed) ||
    isMarkdownRequestLine(trimmed) ||
    isMarkdownTableStart(lines, index) ||
    Boolean(parseMarkdownHeading(trimmed)) ||
    isMarkdownRule(trimmed) ||
    isMarkdownQuoteLine(trimmed) ||
    isMarkdownUnorderedListLine(trimmed) ||
    isMarkdownOrderedListLine(trimmed)
  );
}

function isMarkdownFenceLine(trimmed: string): boolean {
  return /^```/.test(trimmed);
}

function isMarkdownRequestLine(trimmed: string): boolean {
  return (
    /^(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\s+(?:https?:\/\/|\/)\S*/i.test(trimmed) ||
    /^curl\s+/i.test(trimmed)
  );
}

function isMarkdownRequestContinuationLine(trimmed: string): boolean {
  return (
    isMarkdownRequestLine(trimmed) ||
    /^[A-Za-z0-9-]+:\s+/.test(trimmed) ||
    /^[-]{1,2}[A-Za-z0-9-]+(?:\s|=|$)/.test(trimmed) ||
    /^[-]H\s+/.test(trimmed) ||
    /^[-]d\s+/.test(trimmed) ||
    /^[{}\[\],]$/.test(trimmed) ||
    /^[{\[\]},]/.test(trimmed) ||
    /^["'][^"']+["']\s*:/.test(trimmed)
  );
}

function isMarkdownRule(trimmed: string): boolean {
  return /^(?:-{3,}|_{3,}|\*{3,})$/.test(trimmed);
}

function isMarkdownQuoteLine(trimmed: string): boolean {
  return /^>\s?/.test(trimmed);
}

function isMarkdownUnorderedListLine(trimmed: string): boolean {
  return /^[-*•]\s+/.test(trimmed);
}

function isMarkdownOrderedListLine(trimmed: string): boolean {
  return /^\d+[.)]\s+/.test(trimmed);
}

function isMarkdownTableStart(lines: readonly string[], index: number): boolean {
  const current = lines[index] ?? "";
  const next = lines[index + 1] ?? "";

  return isMarkdownTableRow(current) && isMarkdownTableSeparatorRow(next);
}

function isMarkdownTableRow(line: string): boolean {
  return line.includes("|") && splitMarkdownTableRow(line).length >= 2;
}

function isMarkdownTableSeparatorRow(line: string): boolean {
  const cells = splitMarkdownTableRow(line);

  return cells.length >= 2 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function splitMarkdownTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim())
    .filter((cell) => cell.length > 0);
}

function normalizeMarkdownTableRow(row: readonly string[], size: number): string[] {
  return Array.from({length: size}, (_, index) => row[index] ?? "");
}

function normalizeMarkdownText(value: string): string {
  return value
    .replace(/\\r\\n|\\n|\\r/g, "\n")
    .replace(/\r\n|\r/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function normalizeInlineMarkdownText(value: string): string {
  return normalizeMarkdownText(value).replace(/\n+/g, " ").trim();
}

function isMarkdownLikeText(value: string): boolean {
  const normalized = normalizeMarkdownText(value);

  return (
    /(^|\n)\s{0,3}#{1,6}\s+/.test(normalized) ||
    /(^|\n)\s*[-*•]\s+/.test(normalized) ||
    /(^|\n)\s*\d+[.)]\s+/.test(normalized) ||
    /(^|\n)\s*>\s?/.test(normalized) ||
    /(^|\n)```/.test(normalized) ||
    /(^|\n)\s*(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\s+(?:https?:\/\/|\/)\S*/i.test(normalized) ||
    /(^|\n)\s*curl\s+/i.test(normalized) ||
    /\*\*[^*]+\*\*/.test(normalized) ||
    /`[^`]+`/.test(normalized) ||
    /\[[^\]]+\]\(https?:\/\//i.test(normalized) ||
    /(^|\n)\s*\|?[^|\n]+\|[^|\n]+/.test(normalized) ||
    MARKDOWN_URL_PATTERN.test(normalized)
  );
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


function formatVisualSourceType(value: string): string {
  if (value === "image_attachment") return "Картинка из вложения";
  if (value === "screenshot") return "Скриншот";
  if (value === "pdf_page") return "Страница PDF";
  if (value === "comment_image") return "Картинка из комментария";
  if (value === "description_image") return "Картинка из описания";
  return value.replace(/_/g, " ");
}

function resolveProgressAssetUrl(value: string): string {
  if (/^https?:\/\//i.test(value)) return sanitizeExternalHref(value) ?? "";
  if (value.startsWith("/")) return buildApiUrl(value);
  return value;
}

function renderActionItemMarker(status: ProgressActionItemStatus): ReactElement | string {
  if (status === "running") {
    return <span className="analysis-progress-listing__status-loader" />;
  }

  if (status === "completed") {
    return <Check aria-hidden="true" size={14} strokeWidth={2.4} />;
  }
  if (status === "failed" || status === "warning") {
    return <AlertTriangle aria-hidden="true" size={13} strokeWidth={2.2} />;
  }
  if (status === "cancelled") {
    return <X aria-hidden="true" size={14} strokeWidth={2.4} />;
  }
  return "";
}

function resolveActionItemStatus(
  item: ProgressActionItem,
  event: ProgressEvent,
  index: number,
  total: number,
): ProgressActionItemStatus {
  if (event.status === "completed") return "completed";
  if (event.status === "failed") return "failed";
  if (event.status === "warning") return "warning";
  if (event.status === "cancelled") return "cancelled";

  if (item.status && item.status !== "pending") {
    return item.status;
  }

  if (event.status === "started") {
    return index === Math.max(total - 1, 0) ? "running" : "completed";
  }

  return item.status ?? "pending";
}

function resolveProgressStatusTimelineLabel(
  event: ProgressEvent,
  actionItems: readonly ProgressActionItem[],
): string {
  const statuses = actionItems.map((item, index) => {
    const status = resolveActionItemStatus(item, event, index, actionItems.length);
    return resolveActionItemStatusLabel(status);
  });

  return statuses.length > 0
    ? `Статус события: ${statuses.join(", ")}`
    : `Статус события: ${resolveActionItemStatusLabel("pending")}`;
}

function resolveActionItemStatusLabel(status: ProgressActionItemStatus): string {
  if (status === "running") return "В работе";
  if (status === "completed") return "Готово";
  if (status === "warning") return "Предупреждение";
  if (status === "failed") return "Ошибка";
  if (status === "cancelled") return "Отменено";
  return "Ожидает";
}

function resolveProgressActionItems(event: ProgressEvent): readonly ProgressActionItem[] {
  const rawActionItems = event.payload?.actionItems;
  const parsedActionItems = Array.isArray(rawActionItems)
    ? rawActionItems.map(readActionItem).filter(isProgressActionItem)
    : [];

  if (parsedActionItems.length > 0) {
    return parsedActionItems;
  }

  const decisionItems = deriveDecisionActionItems(event);
  if (decisionItems.length > 0) {
    return decisionItems;
  }

  return [deriveFallbackActionItem(event)];
}

function deriveDecisionActionItems(event: ProgressEvent): readonly ProgressActionItem[] {
  const payload = event.payload;
  if (!payload) return [];

  const title = readString(payload.agentDecisionTitle);
  const summary = readString(payload.agentDecisionSummary);
  const question = readString(payload.agentDecisionOpenQuestion);
  const risk = readString(payload.agentDecisionRiskFocus);

  if (!title && !summary && !question && !risk) return [];

  const items: Array<ProgressActionItem | null> = [
    title
      ? {
          title: "Уточнила фокус",
          detail: cleanAgentCopy(title),
          status: "completed",
          kind: "agent",
        }
      : null,
    summary
      ? {
          title: "Сверила следующий шаг с контекстом",
          detail: cleanAgentCopy(summary),
          status: event.status === "started" ? "running" : "completed",
          kind: "agent",
        }
      : null,
    question
      ? {
          title: "Вопрос для проверки",
          detail: cleanAgentCopy(question),
          status: "pending",
          kind: "question",
        }
      : null,
    risk
      ? {
          title: "Риск, который нужно удержать в анализе",
          detail: cleanAgentCopy(risk),
          status: "pending",
          kind: "risk",
        }
      : null,
  ];

  return items.filter(isProgressActionItem);
}

function readActionItem(value: unknown): ProgressActionItem | null {
  if (!isRecord(value)) return null;

  const title = readString(value.title);
  if (!title) return null;

  return {
    title: cleanAgentCopy(title) ?? title,
    detail: cleanAgentCopy(readString(value.detail)),
    status: readActionItemStatus(value.status),
    kind: readString(value.kind),
  };
}

function deriveFallbackActionItem(event: ProgressEvent): ProgressActionItem {
  return {
    title: cleanAgentCopy(resolveFallbackTitle(event)) ?? "Событие анализа",
    detail: resolveFallbackDetail(event),
    status:
      event.status === "started"
        ? "running"
        : event.status === "info"
          ? "pending"
          : event.status,
    kind: event.eventType,
  };
}

function resolveFallbackTitle(event: ProgressEvent): string {
  const eventLabel = cleanAgentCopy(readString(event.payload?.eventLabel));
  if (eventLabel) return eventLabel;

  const cleanedMessage = cleanAgentCopy(event.message);

  if (cleanedMessage && !/^analysis agent/i.test(cleanedMessage)) {
    return cleanedMessage;
  }

  if (event.eventType === "agent_step_started") return "Запущен шаг агента";
  if (event.eventType === "agent_step_completed") return "Шаг агента завершён";
  if (event.eventType === "agent_run_started") return "Агент начал анализ";
  if (event.eventType === "agent_run_completed") return "Агент завершил анализ";
  if (event.eventType === "source_read_started") return "Источник открыт для чтения";
  if (event.eventType === "source_read_completed") return "Источник добавлен в контекст";
  if (event.eventType === "stage_started") return "Этап запущен";
  if (event.eventType === "stage_completed") return "Этап завершён";
  if (event.eventType === "warning") return "Есть предупреждение";
  if (event.eventType === "session_failed") return "Сессия завершилась ошибкой";
  if (event.eventType === "session_cancelled") return "Сессия отменена";
  if (event.eventType === "session_completed") return "Сессия завершена";

  return cleanedMessage || "Событие анализа";
}

function resolveFallbackDetail(event: ProgressEvent): string | null {
  const payload = event.payload;
  if (!payload) return null;

  const values = [
    readString(payload.toolName),
    readString(payload.taskKey) ?? readString(payload.trackerKey),
    readString(payload.sourceId),
    readString(payload.rootKey),
  ]
    .map(cleanAgentCopy)
    .filter((value): value is string => Boolean(value));

  if (values.length === 0) return null;

  return values.join(" · ");
}

function readActionItemStatus(value: unknown): ProgressActionItemStatus | null {
  if (typeof value !== "string") return null;
  if (
    value === "pending" ||
    value === "running" ||
    value === "completed" ||
    value === "warning" ||
    value === "failed" ||
    value === "cancelled"
  ) {
    return value;
  }
  return null;
}

function readString(value: unknown): string | null {
  return typeof value === "string" && value.trim()
    ? value.trim()
    : null;
}

function cleanAgentCopy(value: string | null): string | null {
  if (!value) return null;

  const stripped = value
    .replace(/\\r\\n|\\n|\\r/g, "\n")
    .replace(/\r\n|\r/g, "\n")
    .replace(/^SOVA\s*[:—-]?\s*/i, "")
    .replace(/^Сова\s*[:—-]?\s*/i, "")
    .replace(/\bSOVA\s+(?=(свер|провер|уточ|сохран|выбра|откры|чит|готов|заверш))/gi, "")
    .trim();

  const cleaned = isMarkdownLikeText(stripped)
    ? normalizeMarkdownText(stripped)
    : stripped.replace(/\s+/g, " ").trim();

  return cleaned || null;
}
function resolveVlmProgressDetails(event: ProgressEvent): VlmProgressDetails | null {
  const payload = event.payload;
  if (!payload) return null;

  const sourceType = readString(payload.sourceType);
  const toolName = readString(payload.toolName);
  if (sourceType !== "vlm" && toolName !== "vlm_visual_reader") return null;

  const observation =
    readString(payload.visualObservationFull) ??
    readString(payload.visualObservation);
  const imageUrl = readString(payload.visualSourceImageUrl);

  if (!observation && !imageUrl) return null;

  return {
    observation: observation ?? "Описание изображения пока не получено.",
    ocrText: readString(payload.ocrTextFull) ?? readString(payload.ocrText),
    fileName: readString(payload.fileName),
    imageUrl,
    imageMimeType: readString(payload.visualSourceImageMimeType),
    taskKey: readString(payload.taskKey) ?? readString(payload.trackerKey),
    visualSourceType: readString(payload.visualSourceType),
    sourceContextLabel: readString(payload.visualSourceContextLabel),
    sourceContextText: readString(payload.visualSourceContextText),
  };
}

function buildTrackerTaskUrl(taskKey: string): string {
  return `/api/workspace/issues/${encodeURIComponent(taskKey)}`;
}

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isProgressActionItem(value: ProgressActionItem | null): value is ProgressActionItem {
  return value !== null;
}

/**
 * Определяет `Progress Stage Filter` для повторного использования внутри экрана хода анализа и live-прогресса.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function resolveProgressStageFilter(
  values: readonly string[],
): ProgressEventStageFilter {
  const [value] = values;

  if (!value || value === ANALYSIS_PROGRESS_STAGE_FILTER_ALL) {
    return ANALYSIS_PROGRESS_STAGE_FILTER_ALL;
  }

  return isAnalysisStage(value)
    ? value
    : ANALYSIS_PROGRESS_STAGE_FILTER_ALL;
}

function formatProgressEventTimestamp(timestamp: string): string {
  return new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(new Date(timestamp));
}

function isProgressEventStatus(value: string): value is ProgressEventStatus {
  return PROGRESS_EVENT_STATUSES.some((status) => status === value);
}

function isAnalysisStage(value: string): value is AnalysisStage {
  return ANALYSIS_STAGES.some((stage) => stage === value);
}
