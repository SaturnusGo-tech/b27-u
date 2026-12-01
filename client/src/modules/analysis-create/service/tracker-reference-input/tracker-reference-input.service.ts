import type {CreateAnalysisTrackerReference} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

/**
 * Разбирает и нормализует `Tracker Reference Draft` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function parseTrackerReferenceDraft(raw: string): string[] {
  const items = raw
    .split(/[\n,;]+/g)
    .map((value) => value.trim())
    .filter(Boolean);

  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of items) {
    const identity = item.toLowerCase();

    if (seen.has(identity)) {
      continue;
    }

    seen.add(identity);
    result.push(item);
  }

  return result;
}

/**
 * Добавляет `Tracker References` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function appendTrackerReferences(
  current: readonly CreateAnalysisTrackerReference[],
  incoming: readonly string[],
  includeChildTasks: boolean,
): CreateAnalysisTrackerReference[] {
  const seen = new Set(current.map((item) => item.reference.toLowerCase()));
  const merged = [...current];

  for (const item of incoming) {
    const identity = item.toLowerCase();

    if (seen.has(identity)) {
      continue;
    }

    seen.add(identity);
    merged.push({
      reference: item,
      includeChildTasks,
    });
  }

  return merged;
}
