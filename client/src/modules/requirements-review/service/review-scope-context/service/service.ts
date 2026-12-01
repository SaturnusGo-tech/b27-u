import type {
  RequirementsReviewScopeContext,
  RequirementsReviewScopeDocumentationLink,
  RequirementsReviewScopeRelatedTask,
  RequirementsReviewScopeSourceReference,
} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";

import {
  asArray,
  asRecord,
  asString,
  isFileLikeDocumentation,
  resolveDocumentationFileExtension,
  resolveDocumentationPreviewImageUrl,
  resolveDocumentationReaderUrl,
  resolveDocumentationTitle,
  resolveSourceKind,
} from "../helpers/helpers";
import type {
  BuildRequirementsReviewScopeContextInput,
  UnknownRecord,
} from "../types/types";

/**
 * Собирает `Requirements Review Scope Context` для экрана review требований.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function buildRequirementsReviewScopeContext(
  input: BuildRequirementsReviewScopeContextInput,
): RequirementsReviewScopeContext {
  const scope = findScope(input.sourceContext, input.activeScopeId);
  const context = asRecord(scope?.context);

  return {
    documentationLinks: resolveDocumentationLinks(context),
    relatedTasks: resolveRelatedTasks(context, input.trackerKey),
    sourceReferences: resolveSourceReferences(context),
  };
}

function findScope(
  sourceContext: unknown,
  activeScopeId: string,
): UnknownRecord | null {
  const contextCollection = asRecord(sourceContext);

  for (const scope of asArray(contextCollection?.scopes)) {
    const record = asRecord(scope);

    if (asString(record?.scopeId) === activeScopeId) {
      return record;
    }
  }

  return null;
}

function resolveDocumentationLinks(
  context: UnknownRecord | null,
): readonly RequirementsReviewScopeDocumentationLink[] {
  const result = new Map<string, RequirementsReviewScopeDocumentationLink>();

  for (const binding of asArray(context?.documentationBindings)) {
    const record = asRecord(binding);
    const documentation = asRecord(record?.documentation);
    const documentationUrl =
      asString(documentation?.finalUrl) ?? asString(documentation?.requestedUrl);

    if (!documentationUrl) {
      continue;
    }

    const sourceKind = resolveSourceKind(record?.sourceKind);
    const uniqueKey = `${sourceKind}|${documentationUrl}`;
    const contentFamily = asString(documentation?.contentFamily);
    const contentType = asString(documentation?.contentType);

    if (result.has(uniqueKey)) {
      continue;
    }

    const title = resolveDocumentationTitle(
      record,
      documentation,
      documentationUrl,
      result.size,
    );
    const fileExtension = resolveDocumentationFileExtension(
      documentationUrl,
      title,
      contentType,
    );

    result.set(uniqueKey, {
      documentationUrl,
      readerUrl: resolveDocumentationReaderUrl(documentationUrl, title),
      title,
      sourceKind,
      previewImageUrl: resolveDocumentationPreviewImageUrl(record, documentationUrl),
      fileExtension,
      isFileLike: isFileLikeDocumentation(
        sourceKind,
        documentationUrl,
        contentFamily,
        fileExtension,
      ),
    });
  }

  return [...result.values()];
}

function resolveRelatedTasks(
  context: UnknownRecord | null,
  trackerKey: string,
): readonly RequirementsReviewScopeRelatedTask[] {
  const rootKey = trackerKey.trim().toUpperCase();
  const result = new Map<string, RequirementsReviewScopeRelatedTask>();

  for (const task of asArray(context?.trackerTasks)) {
    const record = asRecord(task);
    const key = asString(record?.key)?.toUpperCase();

    if (!key || key === rootKey || result.has(key)) {
      continue;
    }

    result.set(key, {
      key,
      title: asString(record?.title) ?? key,
      href:
        asString(record?.url) ??
        asString(record?.webUrl) ??
        asString(record?.browserUrl),
    });
  }

  return [...result.values()];
}

function resolveSourceReferences(
  context: UnknownRecord | null,
): ReadonlyMap<string, RequirementsReviewScopeSourceReference> {
  const references = new Map<string, RequirementsReviewScopeSourceReference>();

  for (const binding of asArray(context?.documentationBindings)) {
    const record = asRecord(binding);
    const documentation = asRecord(record?.documentation);
    const sourceId = asString(documentation?.sourceId);
    const href =
      asString(documentation?.finalUrl) ?? asString(documentation?.requestedUrl);

    if (!sourceId || !href) {
      continue;
    }

    references.set(sourceId, {
      sourceId,
      label: resolveDocumentationTitle(record, documentation, href, references.size),
      href,
      sourceKind: resolveSourceKind(record?.sourceKind),
    });
  }

  for (const task of asArray(context?.trackerTasks)) {
    const record = asRecord(task);
    const sourceId = asString(record?.sourceId);

    if (!sourceId) {
      continue;
    }

    references.set(sourceId, {
      sourceId,
      label: asString(record?.key)?.toUpperCase() ?? sourceId,
      href:
        asString(record?.url) ??
        asString(record?.webUrl) ??
        asString(record?.browserUrl),
      sourceKind: "tracker",
    });
  }

  return references;
}
