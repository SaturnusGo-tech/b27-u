import type {GeneratedTestCase, TestCaseStep} from "@/modules/test-cases/domain/test-case/test-case.types";
import type {TestCaseDraft} from "@/modules/test-cases/domain/test-case-draft/test-case-draft.types";
import {toEditableTestCase} from "@/modules/test-cases/service/test-case-draft-mapper/test-case-draft-mapper.service";

/**
 * Проверяет `Test Case Draft Dirty` для модуля сгенерированных тест-кейсов.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function isTestCaseDraftDirty(draft: TestCaseDraft, source: GeneratedTestCase): boolean {
  const normalizedDraft = toEditableTestCase(draft);

  return (
    normalizedDraft.id !== source.id ||
    normalizedDraft.title !== source.title ||
    normalizedDraft.objective !== source.objective ||
    normalizedDraft.priority !== source.priority ||
    normalizedDraft.testType !== source.testType ||
    !areStringArraysEqual(normalizedDraft.preconditions, source.preconditions) ||
    !areStepsEqual(normalizedDraft.steps, source.steps) ||
    !areStringArraysEqual(normalizedDraft.sourceIds, source.sourceIds)
  );
}

function areStringArraysEqual(left: readonly string[], right: readonly string[]): boolean {
  return left.length === right.length && left.every((item, index) => item === right[index]);
}

function areStepsEqual(left: readonly TestCaseStep[], right: readonly TestCaseStep[]): boolean {
  return left.length === right.length && left.every((step, index) => {
    const other = right[index];
    return Boolean(other && step.action === other.action && step.expectedResult === other.expectedResult);
  });
}
