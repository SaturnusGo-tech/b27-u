import {
  BROKEN_OBJECT_TOKEN_PATTERN,
  MAX_TABLE_COLUMNS,
  MIN_HEADERLESS_TABLE_CELLS,
  MIN_LOOSE_TABLE_CELLS,
  MIN_TABLE_COLUMNS,
  PHONE_CELL_PATTERN,
} from "../constants/constants";

export function normalizeRow(
  cells: readonly string[],
  columnsCount: number,
): readonly string[] {
  const row = [...cells];

  if (row.length > columnsCount) {
    const overflow = row.splice(columnsCount - 1).join(" ");
    row.push(cleanCell(overflow));
  }

  while (row.length < columnsCount) {
    row.push("");
  }

  return row.slice(0, columnsCount).map(cleanCell);
}

export function chunkCells(
  cells: readonly string[],
  columnsCount: number,
): readonly (readonly string[])[] {
  const rows: string[][] = [];

  for (let index = 0; index < cells.length; index += columnsCount) {
    rows.push([...normalizeRow(cells.slice(index, index + columnsCount), columnsCount)]);
  }

  return rows;
}

export function splitPipeCells(value: string): readonly string[] {
  return value
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map(cleanCell)
    .filter((cell, index, cells) => cell.length > 0 || index < cells.length - 1);
}

export function cleanCell(value: string): string {
  return value
    .replace(BROKEN_OBJECT_TOKEN_PATTERN, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeText(value: string): string {
  return value
    .replace(/\\r\\n|\\n|\\r/g, "\n")
    .replace(/\r\n?/g, "\n")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function splitParagraphs(value: string): readonly string[] {
  return value
    .split(/\n{2,}/g)
    .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

export function isPipeTableLine(line: string): boolean {
  return line.includes("|") && splitPipeCells(line).length >= MIN_TABLE_COLUMNS;
}

export function isMarkdownSeparatorLine(line: string): boolean {
  return /^\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?$/u.test(line);
}

export function isValidColumns(columns: readonly string[]): boolean {
  return (
    columns.length >= MIN_TABLE_COLUMNS &&
    columns.length <= MAX_TABLE_COLUMNS &&
    columns.every((column) => column.trim().length > 0)
  );
}

export function countChar(value: string, char: string): number {
  return [...value].filter((item) => item === char).length;
}

export function buildHeaderlessRows(
  cells: readonly string[],
): readonly (readonly string[])[] {
  const columnsCount = resolveHeaderlessColumnsCount(cells);

  if (!columnsCount) {
    return [];
  }

  return chunkCells(cells, columnsCount).filter(hasRenderableRow);
}

function resolveHeaderlessColumnsCount(cells: readonly string[]): number | null {
  if (cells.length < MIN_TABLE_COLUMNS) {
    return null;
  }

  const markerIndexes = cells
    .map((cell, index) => (PHONE_CELL_PATTERN.test(cell) ? index : -1))
    .filter((index) => index >= 0);
  const dominantDistance =
    cells.length >= MIN_HEADERLESS_TABLE_CELLS
      ? resolveDominantMarkerDistance(markerIndexes)
      : null;

  if (dominantDistance) {
    return dominantDistance;
  }

  return resolveSingleRowColumnsCount(cells, markerIndexes);
}

function resolveDominantMarkerDistance(
  markerIndexes: readonly number[],
): number | null {
  if (markerIndexes.length < 2) {
    return null;
  }

  const distances = new Map<number, number>();

  for (let index = 1; index < markerIndexes.length; index += 1) {
    const distance = markerIndexes[index] - markerIndexes[index - 1];

    if (distance >= MIN_TABLE_COLUMNS && distance <= MAX_TABLE_COLUMNS) {
      distances.set(distance, (distances.get(distance) ?? 0) + 1);
    }
  }

  return [...distances.entries()]
    .sort((left, right) => right[1] - left[1] || right[0] - left[0])
    .at(0)?.[0] ?? null;
}

function resolveSingleRowColumnsCount(
  cells: readonly string[],
  markerIndexes: readonly number[],
): number | null {
  if (
    cells.length >= MIN_LOOSE_TABLE_CELLS &&
    cells.length <= MAX_TABLE_COLUMNS &&
    (markerIndexes.length > 0 || cells.length >= MIN_HEADERLESS_TABLE_CELLS)
  ) {
    return cells.length;
  }

  return null;
}

function hasRenderableRow(row: readonly string[]): boolean {
  return row.filter(Boolean).length >= MIN_TABLE_COLUMNS;
}
