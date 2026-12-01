import type {DocumentationSourceKind} from "@/modules/analysis-create/domain/documentation-source/documentation-source.types";

import {DOCUMENTATION_SOURCE_KINDS} from "../constants/constants";
import type {UnknownRecord} from "../types/types";

/**
 * Безопасно приводит `Record` в сервисном слое экрана review требований.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function asRecord(value: unknown): UnknownRecord | null {
  return isUnknownRecord(value) ? value : null;
}

/**
 * Безопасно приводит `Array` в сервисном слое экрана review требований.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function asArray(value: unknown): readonly unknown[] {
  return Array.isArray(value) ? value : [];
}

/**
 * Безопасно приводит `String` в сервисном слое экрана review требований.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function asString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : null;
}

/**
 * Определяет `Source Kind` для экрана review требований.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function resolveSourceKind(value: unknown): DocumentationSourceKind {
  const sourceKind = asString(value);

  return sourceKind && isDocumentationSourceKind(sourceKind)
    ? sourceKind
    : "generic";
}

/**
 * Определяет `Documentation Title` для экрана review требований.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function resolveDocumentationTitle(
  binding: UnknownRecord | null,
  documentation: UnknownRecord | null,
  documentationUrl: string,
  index: number,
): string {
  const metadata = asRecord(documentation?.metadata) ?? asRecord(binding?.metadata);
  const openGraph =
    asRecord(documentation?.openGraph) ??
    asRecord(metadata?.openGraph) ??
    asRecord(metadata?.og);

  const explicitTitle =
    asString(binding?.displayName) ??
    asString(binding?.title) ??
    asString(binding?.name) ??
    asString(binding?.fileName) ??
    asString(documentation?.displayName) ??
    asString(documentation?.title) ??
    asString(documentation?.name) ??
    asString(documentation?.fileName) ??
    asString(documentation?.originalFileName) ??
    asString(metadata?.displayName) ??
    asString(metadata?.title) ??
    asString(metadata?.name) ??
    asString(metadata?.fileName) ??
    asString(openGraph?.title);

  if (explicitTitle) {
    return explicitTitle;
  }

  const fileName = resolveFileNameFromUrl(documentationUrl);

  if (fileName) {
    return fileName;
  }

  try {
    const {hostname} = new URL(documentationUrl);

    return hostname.replace(/^www\./, "");
  } catch {
    return `Документация ${index + 1}`;
  }
}

/**
 * Возвращает route внутреннего reader, чтобы клиент не открывал вложение как скачивание.
 */
export function resolveDocumentationReaderUrl(
  documentationUrl: string,
  title: string,
): string {
  const params = new URLSearchParams();
  params.set("url", documentationUrl);
  params.set("name", title);

  return `/api/analysis/documentation-sources/reader?${params.toString()}`;
}

/**
 * Определяет расширение файла для компактного превью в списке документации.
 */
export function resolveDocumentationFileExtension(
  documentationUrl: string,
  title: string,
  contentType: string | null,
): string | null {
  return (
    fileExtensionFromPath(title) ??
    fileExtensionFromUrl(documentationUrl) ??
    fileExtensionFromContentType(contentType)
  );
}

/**
 * Distinguishes document links from downloadable issue attachments.
 */
export function isFileLikeDocumentation(
  sourceKind: DocumentationSourceKind,
  documentationUrl: string,
  contentFamily: string | null,
  fileExtension: string | null,
): boolean {
  if (sourceKind === "wiki" || sourceKind === "tms") {
    return false;
  }

  if (fileExtension) {
    return true;
  }

  if (
    contentFamily &&
    ["markdown", "pdf", "spreadsheet", "text", "word"].includes(contentFamily)
  ) {
    return true;
  }

  return isFileDownloadUrl(documentationUrl);
}

/**
 * Достаёт превью документа из уже собранного source context.
 * Не подменяет реальный превью-URL логотипом сервиса.
 */
export function resolveDocumentationPreviewImageUrl(
  binding: UnknownRecord | null,
  documentationUrl: string,
): string | null {
  const documentation = asRecord(binding?.documentation);
  const metadata = asRecord(documentation?.metadata) ?? asRecord(binding?.metadata);
  const visual = asRecord(documentation?.visual) ?? asRecord(binding?.visual);
  const openGraph =
    asRecord(documentation?.openGraph) ??
    asRecord(metadata?.openGraph) ??
    asRecord(metadata?.og);

  const explicitPreview =
    asString(documentation?.previewImageUrl) ??
    asString(documentation?.previewUrl) ??
    asString(documentation?.thumbnailUrl) ??
    asString(documentation?.screenshotUrl) ??
    asString(documentation?.coverUrl) ??
    asString(documentation?.imageUrl) ??
    asString(metadata?.previewImageUrl) ??
    asString(metadata?.thumbnailUrl) ??
    asString(metadata?.screenshotUrl) ??
    asString(visual?.previewImageUrl) ??
    asString(visual?.screenshotUrl) ??
    asString(openGraph?.image) ??
    asString(openGraph?.imageUrl);

  if (explicitPreview) {
    return explicitPreview;
  }

  const imageName =
    asString(binding?.displayName) ??
    asString(documentation?.displayName) ??
    asString(documentation?.fileName) ??
    asString(documentation?.name);

  if (isImageDocumentUrl(documentationUrl) || isImageDocumentUrl(imageName ?? "")) {
    return resolveDocumentationPreviewUrl(documentationUrl, imageName);
  }

  return null;
}

function isUnknownRecord(value: unknown): value is UnknownRecord {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isDocumentationSourceKind(
  value: string,
): value is DocumentationSourceKind {
  return DOCUMENTATION_SOURCE_KINDS.has(value);
}

function isImageDocumentUrl(value: string): boolean {
  try {
    const {pathname} = new URL(value);

    return /\.(?:avif|gif|jpe?g|png|webp)$/i.test(pathname);
  } catch {
    return /\.(?:avif|gif|jpe?g|png|webp)(?:[?#].*)?$/i.test(value);
  }
}

function resolveDocumentationPreviewUrl(
  documentationUrl: string,
  name: string | null,
): string {
  const params = new URLSearchParams();
  params.set("url", documentationUrl);

  if (name) {
    params.set("name", name);
  }

  return `/api/analysis/documentation-sources/preview?${params.toString()}`;
}

function resolveFileNameFromUrl(value: string): string | null {
  try {
    const pathname = new URL(value).pathname;
    const rawName = pathname.split("/").filter(Boolean).at(-1);

    if (!rawName || !rawName.includes(".")) {
      return null;
    }

    return decodeURIComponent(rawName).trim() || null;
  } catch {
    const rawName = value.split(/[?#]/)[0]?.split("/").filter(Boolean).at(-1);

    if (!rawName || !rawName.includes(".")) {
      return null;
    }

    try {
      return decodeURIComponent(rawName).trim() || null;
    } catch {
      return rawName.trim() || null;
    }
  }
}

function fileExtensionFromUrl(value: string): string | null {
  try {
    return fileExtensionFromPath(new URL(value).pathname);
  } catch {
    return fileExtensionFromPath(value);
  }
}

function fileExtensionFromPath(value: string): string | null {
  const match = value.toLowerCase().match(/\.([a-z0-9]+)(?:[?#].*)?$/);
  return match?.[1] ?? null;
}

function fileExtensionFromContentType(value: string | null): string | null {
  const mime = value?.split(";")[0]?.trim().toLowerCase();

  if (!mime) return null;
  if (mime === "application/pdf") return "pdf";
  if (mime === "application/vnd.ms-excel") return "xls";
  if (
    mime ===
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  ) {
    return "xlsx";
  }
  if (
    mime ===
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    return "docx";
  }
  if (mime === "text/csv" || mime === "application/csv") return "csv";
  if (mime === "text/markdown" || mime === "application/markdown") return "md";
  if (mime === "text/plain") return "txt";
  if (mime === "text/html" || mime === "application/xhtml+xml") return "html";
  if (mime.startsWith("image/")) return mime.replace("image/", "");

  return null;
}

function isFileDownloadUrl(value: string): boolean {
  try {
    const {pathname} = new URL(value);
    return /\.(?:csv|docx?|html?|md|pdf|txt|xlsx?|gif|jpe?g|png|webp)$/i.test(
      pathname,
    );
  } catch {
    return /\.(?:csv|docx?|html?|md|pdf|txt|xlsx?|gif|jpe?g|png|webp)(?:[?#].*)?$/i.test(
      value,
    );
  }
}
