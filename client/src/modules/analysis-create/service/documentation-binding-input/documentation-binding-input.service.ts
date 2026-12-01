import type {CreateAnalysisDocumentationBinding} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

/**
 * Добавляет `Documentation Bindings` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function appendDocumentationBindings(
  current: readonly CreateAnalysisDocumentationBinding[],
  additions: readonly CreateAnalysisDocumentationBinding[],
): readonly CreateAnalysisDocumentationBinding[] {
  const deduped = new Map<string, CreateAnalysisDocumentationBinding>();

  for (const binding of current) {
    deduped.set(createDocumentationBindingKey(binding), binding);
  }

  for (const binding of additions) {
    deduped.set(createDocumentationBindingKey(binding), binding);
  }

  return [...deduped.values()];
}

/**
 * Удаляет `Documentation Binding` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function removeDocumentationBinding(
  current: readonly CreateAnalysisDocumentationBinding[],
  binding: CreateAnalysisDocumentationBinding,
): readonly CreateAnalysisDocumentationBinding[] {
  const keyToRemove = createDocumentationBindingKey(binding);

  return current.filter(
    (currentBinding) => createDocumentationBindingKey(currentBinding) !== keyToRemove,
  );
}

/**
 * Удаляет `Documentation Bindings For Tracker Reference` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function removeDocumentationBindingsForTrackerReference(
  current: readonly CreateAnalysisDocumentationBinding[],
  trackerReference: string,
): readonly CreateAnalysisDocumentationBinding[] {
  return current.filter((binding) => binding.trackerReference !== trackerReference);
}

/**
 * Формирует `Documentation Binding Key` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function createDocumentationBindingKey(
  binding: CreateAnalysisDocumentationBinding,
): string {
  return `${binding.trackerReference.trim()}|${binding.documentationUrl.trim()}`;
}
