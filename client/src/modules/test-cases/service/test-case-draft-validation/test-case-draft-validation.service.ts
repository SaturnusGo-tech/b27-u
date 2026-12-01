import {TEST_CASE_LIMITS} from "@/modules/test-cases/constants/test-case-limits/test-case-limits.constants";
import type {
  TestCaseDraft,
  TestCaseDraftErrors,
} from "@/modules/test-cases/domain/test-case-draft/test-case-draft.types";

/**
 * Проверяет `Test Case Draft` для модуля сгенерированных тест-кейсов.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function validateTestCaseDraft(draft: TestCaseDraft): TestCaseDraftErrors {
  const errors: TestCaseDraftErrors = {};

  if (!draft.title.trim()) errors.title = "Укажите название тест-кейса.";
  else if (draft.title.trim().length > TEST_CASE_LIMITS.titleMaxLength) errors.title = `Название не должно превышать ${TEST_CASE_LIMITS.titleMaxLength} символов.`;

  if (!draft.objective.trim()) errors.objective = "Укажите цель проверки.";
  else if (draft.objective.trim().length > TEST_CASE_LIMITS.objectiveMaxLength) errors.objective = `Цель не должна превышать ${TEST_CASE_LIMITS.objectiveMaxLength} символов.`;

  if (draft.preconditions.length > TEST_CASE_LIMITS.preconditions.maxCount) errors.preconditions = `Можно указать не больше ${TEST_CASE_LIMITS.preconditions.maxCount} предусловий.`;
  else if (draft.preconditions.some((item) => !item.trim())) errors.preconditions = "Пустые предусловия запрещены.";
  else if (draft.preconditions.some((item) => item.trim().length > TEST_CASE_LIMITS.preconditions.maxLength)) errors.preconditions = `Одно предусловие не должно превышать ${TEST_CASE_LIMITS.preconditions.maxLength} символов.`;

  if (draft.steps.length < TEST_CASE_LIMITS.steps.minCount) errors.steps = "Нужен хотя бы один шаг.";
  else if (draft.steps.length > TEST_CASE_LIMITS.steps.maxCount) errors.steps = `Можно указать не больше ${TEST_CASE_LIMITS.steps.maxCount} шагов.`;
  else if (draft.steps.some((step) => !step.action.trim() || !step.expectedResult.trim())) errors.steps = "У каждого шага должны быть действие и ожидаемый результат.";
  else if (draft.steps.some((step) => step.action.trim().length > TEST_CASE_LIMITS.steps.actionMaxLength || step.expectedResult.trim().length > TEST_CASE_LIMITS.steps.expectedResultMaxLength)) errors.steps = `Действие и ожидаемый результат не должны превышать ${TEST_CASE_LIMITS.steps.actionMaxLength} символов.`;

  if (draft.sourceIds.length < TEST_CASE_LIMITS.sourceIds.minCount) errors.sourceIds = "Должен остаться хотя бы один source ID.";
  else if (draft.sourceIds.length > TEST_CASE_LIMITS.sourceIds.maxCount) errors.sourceIds = `Можно указать не больше ${TEST_CASE_LIMITS.sourceIds.maxCount} source ID.`;
  else if (draft.sourceIds.some((item) => !item.trim())) errors.sourceIds = "Пустые source ID запрещены.";
  else if (draft.sourceIds.some((item) => item.trim().length > TEST_CASE_LIMITS.sourceIds.maxLength)) errors.sourceIds = `Один source ID не должен превышать ${TEST_CASE_LIMITS.sourceIds.maxLength} символов.`;

  return errors;
}
