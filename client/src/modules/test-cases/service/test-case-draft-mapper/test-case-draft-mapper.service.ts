import type {GeneratedTestCase} from "@/modules/test-cases/domain/test-case/test-case.types";
import type {TestCaseDraft} from "@/modules/test-cases/domain/test-case-draft/test-case-draft.types";

/**
 * Формирует `Test Case Draft` для модуля сгенерированных тест-кейсов.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function createTestCaseDraft(testCase: GeneratedTestCase): TestCaseDraft {
  return {
    id: testCase.id,
    title: testCase.title,
    objective: testCase.objective,
    preconditions: [...testCase.preconditions],
    steps: testCase.steps.map((step) => ({...step})),
    priority: testCase.priority,
    testType: testCase.testType,
    sourceIds: [...testCase.sourceIds],
  };
}

/**
 * Преобразует `Editable Test Case` для модуля сгенерированных тест-кейсов.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function toEditableTestCase(draft: TestCaseDraft): GeneratedTestCase {
  return {
    id: draft.id,
    title: draft.title.trim(),
    objective: draft.objective.trim(),
    preconditions: draft.preconditions.map((item) => item.trim()).filter(Boolean),
    steps: draft.steps.map((step) => ({
      action: step.action.trim(),
      expectedResult: step.expectedResult.trim(),
    })),
    priority: draft.priority,
    testType: draft.testType,
    sourceIds: draft.sourceIds.map((item) => item.trim()).filter(Boolean),
  };
}
