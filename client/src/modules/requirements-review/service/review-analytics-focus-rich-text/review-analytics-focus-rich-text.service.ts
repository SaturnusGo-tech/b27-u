import type {
  ReviewAnalyticsFocusRichTextBlockquote,
  ReviewAnalyticsFocusRichTextHeading,
  ReviewAnalyticsFocusRichTextList,
  ReviewAnalyticsFocusRichTextParagraph,
  ReviewAnalyticsFocusRichTextSegment,
  ReviewAnalyticsFocusRichTextTable,
} from "@/modules/requirements-review/domain/review-analytics-focus-rich-text";

import {
  COLLAPSED_SHEET_PREFIX_PATTERN,
  LONG_NUMBER_ROW_START_PATTERN,
  MAX_TABLE_COLUMNS,
  MIN_TABLE_PIPES,
  TRAILING_ROW_START_PATTERN,
} from "./constants/constants";
import {
  buildHeaderlessRows,
  chunkCells,
  cleanCell,
  countChar,
  isMarkdownSeparatorLine,
  isPipeTableLine,
  isValidColumns,
  normalizeRow,
  normalizeText,
  splitPipeCells,
} from "./helpers/helpers";

const COLLAPSED_SECTION_LABEL_PATTERN =
  /(?:^|\s)(Цель проверки|Роль\/актор|Точка входа|Обоснование \(почему покрываем\)|Почему покрываем|Тестовые данные|Предусловия|Шаги|Ожидаемый результат|Фактический результат|Источники|SOVA internal ID|SOVA internal id|Тип проверки|Acceptance criteria|Expected result)\s*:/giu;

export function parseReviewAnalyticsFocusRichText(
  value: string,
): readonly ReviewAnalyticsFocusRichTextSegment[] {
  const normalizedText = normalizeText(value);
  if (!normalizedText) {
    return [];
  }

  if (!normalizedText.includes("\n")) {
    const collapsedTable = parseCollapsedPipeTable(normalizedText);
    if (collapsedTable) {
      return [collapsedTable];
    }
  }

  const text = restoreCollapsedSectionLabels(normalizedText);

  return parseRichTextBlocks(text);
}

function parseRichTextBlocks(text: string): readonly ReviewAnalyticsFocusRichTextSegment[] {
  const lines = text.split("\n");
  const segments: ReviewAnalyticsFocusRichTextSegment[] = [];
  let lineIndex = 0;

  while (lineIndex < lines.length) {
    const line = lines[lineIndex] ?? "";
    const trimmed = line.trim();

    if (!trimmed) {
      lineIndex += 1;
      continue;
    }

    if (isMarkdownFenceLine(trimmed)) {
      const code = collectCodeBlock(lines, lineIndex);
      segments.push({
        kind: "code",
        id: createSegmentId("code", segments.length),
        text: code.text,
      });
      lineIndex = code.nextIndex;
      continue;
    }

    if (isTableCaptionLine(trimmed) && isTableStart(lines, lineIndex + 1)) {
      const table = collectMultilineTable(lines, lineIndex + 1, trimmed);
      segments.push({
        ...table.segment,
        id: createSegmentId("table", segments.length),
      });
      lineIndex = table.nextIndex;
      continue;
    }

    if (isTableStart(lines, lineIndex)) {
      const table = collectMultilineTable(lines, lineIndex, null);
      segments.push({
        ...table.segment,
        id: createSegmentId("table", segments.length),
      });
      lineIndex = table.nextIndex;
      continue;
    }

    const heading = parseHeading(trimmed, segments.length);
    if (heading) {
      segments.push(heading);
      lineIndex += 1;
      continue;
    }

    if (isRuleLine(trimmed)) {
      segments.push({
        kind: "rule",
        id: createSegmentId("rule", segments.length),
      });
      lineIndex += 1;
      continue;
    }

    if (isQuoteLine(trimmed)) {
      const blockquote = collectBlockquote(lines, lineIndex, segments.length);
      segments.push(blockquote.segment);
      lineIndex = blockquote.nextIndex;
      continue;
    }

    if (isUnorderedListLine(trimmed) || isOrderedListLine(trimmed)) {
      const list = collectList(lines, lineIndex, segments.length);
      segments.push(list.segment);
      lineIndex = list.nextIndex;
      continue;
    }

    const paragraph = collectParagraph(lines, lineIndex, segments.length);
    const collapsedTable = parseCollapsedPipeTable(paragraph.segment.text);
    segments.push(collapsedTable
      ? {
          ...collapsedTable,
          id: createSegmentId("table", segments.length),
        }
      : paragraph.segment);
    lineIndex = paragraph.nextIndex;
  }

  return segments;
}

function collectCodeBlock(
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

function collectMultilineTable(
  lines: readonly string[],
  startIndex: number,
  caption: string | null,
): Readonly<{segment: ReviewAnalyticsFocusRichTextTable; nextIndex: number}> {
  const tableLines: string[] = [];
  let index = startIndex;

  while (index < lines.length) {
    const trimmed = (lines[index] ?? "").trim();
    if (!trimmed || !isPipeTableLine(trimmed)) {
      break;
    }

    tableLines.push(trimmed);
    index += 1;
  }

  const [headerLine = "", maybeSeparatorLine = "", ...restLines] = tableLines;
  const columns = splitPipeCells(headerLine);
  const rowLines = isMarkdownSeparatorLine(maybeSeparatorLine)
    ? restLines
    : tableLines.length > 1
      ? [maybeSeparatorLine, ...restLines]
      : [];

  if (isValidColumns(columns) && rowLines.length > 0) {
    return {
      segment: {
        kind: "table",
        id: "table",
        caption,
        columns,
        rows: rowLines.map((line) =>
          normalizeRow(splitPipeCells(line), columns.length),
        ),
      },
      nextIndex: index,
    };
  }

  const headerlessRows = buildHeaderlessRows(tableLines.flatMap(splitPipeCells));

  return {
    segment: {
      kind: "table",
      id: "table",
      caption,
      columns: [],
      rows: headerlessRows.length > 0 ? headerlessRows : [columns],
    },
    nextIndex: index,
  };
}

function parseHeading(
  trimmed: string,
  index: number,
): ReviewAnalyticsFocusRichTextHeading | null {
  const match = trimmed.match(/^(#{1,4})\s+(.+?)\s*#*$/u);

  if (!match) {
    return null;
  }

  return {
    kind: "heading",
    id: createSegmentId("heading", index),
    level: Math.min(match[1]?.length ?? 1, 4) as 1 | 2 | 3 | 4,
    text: match[2]?.trim() ?? "",
  };
}

function collectBlockquote(
  lines: readonly string[],
  startIndex: number,
  idIndex: number,
): Readonly<{segment: ReviewAnalyticsFocusRichTextBlockquote; nextIndex: number}> {
  const parts: string[] = [];
  let index = startIndex;

  while (index < lines.length) {
    const trimmed = (lines[index] ?? "").trim();
    if (!isQuoteLine(trimmed)) {
      break;
    }

    parts.push(trimmed.replace(/^>\s?/u, "").trim());
    index += 1;
  }

  return {
    segment: {
      kind: "blockquote",
      id: createSegmentId("blockquote", idIndex),
      text: parts.join(" ").trim(),
    },
    nextIndex: index,
  };
}

function collectList(
  lines: readonly string[],
  startIndex: number,
  idIndex: number,
): Readonly<{segment: ReviewAnalyticsFocusRichTextList; nextIndex: number}> {
  const ordered = isOrderedListLine((lines[startIndex] ?? "").trim());
  const items: string[] = [];
  let index = startIndex;

  while (index < lines.length) {
    const trimmed = (lines[index] ?? "").trim();
    const isSameKind = ordered
      ? isOrderedListLine(trimmed)
      : isUnorderedListLine(trimmed);

    if (!isSameKind) {
      break;
    }

    items.push(
      trimmed
        .replace(/^[-*•]\s+/u, "")
        .replace(/^\d+[.)]\s+/u, "")
        .trim(),
    );
    index += 1;
  }

  return {
    segment: {
      kind: "list",
      id: createSegmentId("list", idIndex),
      ordered,
      items,
    },
    nextIndex: index,
  };
}

function collectParagraph(
  lines: readonly string[],
  startIndex: number,
  idIndex: number,
): Readonly<{segment: ReviewAnalyticsFocusRichTextParagraph; nextIndex: number}> {
  const parts: string[] = [];
  let index = startIndex;

  while (index < lines.length) {
    const trimmed = (lines[index] ?? "").trim();

    if (!trimmed) {
      break;
    }

    if (index > startIndex && isBlockStart(lines, index)) {
      break;
    }

    parts.push(trimmed);
    index += 1;
  }

  return {
    segment: {
      kind: "paragraph",
      id: createSegmentId("paragraph", idIndex),
      text: parts.join(" ").replace(/\s+/g, " ").trim(),
    },
    nextIndex: index,
  };
}

function parseCollapsedPipeTable(
  text: string,
): ReviewAnalyticsFocusRichTextTable | null {
  if (countChar(text, "|") < MIN_TABLE_PIPES) {
    return null;
  }

  const {caption, body} = extractCollapsedBody(text);
  const cells = splitPipeCells(body);
  const boundary = resolveCollapsedHeaderBoundary(cells);

  if (!boundary || !isValidColumns(boundary.columns)) {
    const rows = buildHeaderlessRows(cells);
    return rows.length > 0
      ? {
          kind: "table",
          id: "table-0",
          caption,
          columns: [],
          rows,
        }
      : null;
  }

  const rows = splitCollapsedRows(boundary.body, boundary.columns.length);

  if (rows.length === 0) {
    return null;
  }

  return {
    kind: "table",
    id: "table-0",
    caption,
    columns: boundary.columns,
    rows,
  };
}

function extractCollapsedBody(text: string): Readonly<{
  caption: string | null;
  body: string;
}> {
  const match = text.match(COLLAPSED_SHEET_PREFIX_PATTERN);

  if (!match?.groups) {
    return {caption: null, body: text};
  }

  return {
    caption: match.groups.caption.trim(),
    body: match.groups.body.trim(),
  };
}

function resolveCollapsedHeaderBoundary(cells: readonly string[]) {
  const maxIndex = Math.min(MAX_TABLE_COLUMNS - 1, cells.length - 2);

  for (let index = 1; index <= maxIndex; index += 1) {
    const split = splitHeaderCell(cells[index]);

    if (!split) {
      continue;
    }

    const columns = [...cells.slice(0, index), split.header];
    const body = [split.firstValue, ...cells.slice(index + 1)].join(" | ");

    return {columns, body};
  }

  return null;
}

function splitHeaderCell(cell: string) {
  const match = cell.match(TRAILING_ROW_START_PATTERN);

  if (!match?.groups) {
    return null;
  }

  const header = cleanCell(match.groups.header);
  const firstValue = cleanCell(match.groups.value);

  return header && firstValue ? {header, firstValue} : null;
}

function splitCollapsedRows(
  body: string,
  columnsCount: number,
): readonly (readonly string[])[] {
  const matches = [...body.matchAll(LONG_NUMBER_ROW_START_PATTERN)];

  if (matches.length > 1) {
    return matches
      .map((match, index) => {
        const start = match.index ?? 0;
        const end = matches[index + 1]?.index ?? body.length;

        return normalizeRow(splitPipeCells(body.slice(start, end)), columnsCount);
      })
      .filter((row) => row.some(Boolean));
  }

  return chunkCells(splitPipeCells(body), columnsCount).filter((row) =>
    row.some(Boolean),
  );
}

function isBlockStart(lines: readonly string[], index: number): boolean {
  const trimmed = (lines[index] ?? "").trim();

  return (
    isMarkdownFenceLine(trimmed) ||
    isTableStart(lines, index) ||
    Boolean(parseHeading(trimmed, 0)) ||
    isRuleLine(trimmed) ||
    isQuoteLine(trimmed) ||
    isUnorderedListLine(trimmed) ||
    isOrderedListLine(trimmed)
  );
}

function isTableStart(lines: readonly string[], index: number): boolean {
  const current = (lines[index] ?? "").trim();
  const next = (lines[index + 1] ?? "").trim();

  if (!isPipeTableLine(current)) {
    return false;
  }

  return (
    isMarkdownSeparatorLine(next) ||
    isPipeTableLine(next) ||
    countChar(current, "|") >= MIN_TABLE_PIPES
  );
}

function isMarkdownFenceLine(trimmed: string): boolean {
  return /^```/u.test(trimmed);
}

function isTableCaptionLine(trimmed: string): boolean {
  return /^(?:Лист|Sheet)\s*:/iu.test(trimmed);
}

function isRuleLine(trimmed: string): boolean {
  return /^(?:-{3,}|_{3,}|\*{3,})$/u.test(trimmed);
}

function isQuoteLine(trimmed: string): boolean {
  return /^>\s?/u.test(trimmed);
}

function isUnorderedListLine(trimmed: string): boolean {
  return /^[-*•]\s+/u.test(trimmed);
}

function isOrderedListLine(trimmed: string): boolean {
  return /^\d+[.)]\s+/u.test(trimmed);
}

function createSegmentId(kind: string, index: number): string {
  return `${kind}-${index}`;
}

function restoreCollapsedSectionLabels(value: string): string {
  if (value.includes("\n")) {
    return value;
  }

  return value.replace(
    COLLAPSED_SECTION_LABEL_PATTERN,
    (_match, rawLabel: string, offset: number) => {
      const label = rawLabel.trim();
      const prefix = offset > 0 ? "\n\n" : "";

      return `${prefix}**${label}:**`;
    },
  );
}
