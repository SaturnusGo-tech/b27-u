const DOCUMENTATION_REFERENCE_SEPARATOR = /[\n,;]+/g;

/**
 * Разбирает и нормализует `Documentation Reference Draft` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function parseDocumentationReferenceDraft(draft: string): readonly string[] {
  const deduped = new Set<string>();

  for (const rawItem of draft.split(DOCUMENTATION_REFERENCE_SEPARATOR)) {
    const item = rawItem.trim();

    if (item) {
      deduped.add(item);
    }
  }

  return [...deduped.values()];
}
