import type {
  TestCasePriority,
  TestCaseType,
} from "@/modules/test-cases/domain/test-case/test-case.types";
import type {
  TestCasePriorityFilter,
  TestCaseTypeFilter,
} from "@/modules/test-cases/domain/test-case-filter/test-case-filter.types";

export const TEST_CASE_PRIORITY_FILTER_ALL = "all" as const;
export const TEST_CASE_TYPE_FILTER_ALL = "all" as const;

export const TEST_CASE_PRIORITY_OPTIONS: readonly Readonly<{
  value: TestCasePriority;
  content: string;
}>[] = [
  {value: "low", content: "Низкий"},
  {value: "medium", content: "Средний"},
  {value: "high", content: "Высокий"},
  {value: "critical", content: "Критичный"},
];

export const TEST_CASE_TYPE_OPTIONS: readonly Readonly<{
  value: TestCaseType;
  content: string;
}>[] = [
  {value: "functional", content: "Функциональный"},
  {value: "negative", content: "Негативный"},
  {value: "integration", content: "Интеграционный"},
  {value: "regression", content: "Регрессионный"},
  {value: "boundary", content: "Граничный"},
];

export const TEST_CASE_PRIORITY_FILTER_OPTIONS: readonly Readonly<{
  value: TestCasePriorityFilter;
  content: string;
}>[] = [
  {value: TEST_CASE_PRIORITY_FILTER_ALL, content: "Все приоритеты"},
  ...TEST_CASE_PRIORITY_OPTIONS,
];

export const TEST_CASE_TYPE_FILTER_OPTIONS: readonly Readonly<{
  value: TestCaseTypeFilter;
  content: string;
}>[] = [
  {value: TEST_CASE_TYPE_FILTER_ALL, content: "Все типы"},
  ...TEST_CASE_TYPE_OPTIONS,
];

/**
 * Возвращает `Priority Label` для повторного использования внутри модуля сгенерированных тест-кейсов.
 * Сохраняет lookup-логику рядом с используемыми константами, не размазывая её по UI.
 */
export function getPriorityLabel(priority: TestCasePriority): string {
  return (
    TEST_CASE_PRIORITY_OPTIONS.find((option) => option.value === priority)
      ?.content ?? priority
  );
}

/**
 * Возвращает `Type Label` для повторного использования внутри модуля сгенерированных тест-кейсов.
 * Сохраняет lookup-логику рядом с используемыми константами, не размазывая её по UI.
 */
export function getTypeLabel(type: TestCaseType): string {
  return TEST_CASE_TYPE_OPTIONS.find((option) => option.value === type)?.content ?? type;
}

/**
 * Определяет `Test Case Priority Filter` для повторного использования внутри модуля сгенерированных тест-кейсов.
 * Сохраняет lookup-логику рядом с используемыми константами, не размазывая её по UI.
 */
export function resolveTestCasePriorityFilter(
  values: readonly string[],
): TestCasePriorityFilter {
  const [value] = values;

  if (!value || value === TEST_CASE_PRIORITY_FILTER_ALL) {
    return TEST_CASE_PRIORITY_FILTER_ALL;
  }

  return isTestCasePriority(value) ? value : TEST_CASE_PRIORITY_FILTER_ALL;
}

/**
 * Определяет `Test Case Type Filter` для повторного использования внутри модуля сгенерированных тест-кейсов.
 * Сохраняет lookup-логику рядом с используемыми константами, не размазывая её по UI.
 */
export function resolveTestCaseTypeFilter(
  values: readonly string[],
): TestCaseTypeFilter {
  const [value] = values;

  if (!value || value === TEST_CASE_TYPE_FILTER_ALL) {
    return TEST_CASE_TYPE_FILTER_ALL;
  }

  return isTestCaseType(value) ? value : TEST_CASE_TYPE_FILTER_ALL;
}

function isTestCasePriority(value: string): value is TestCasePriority {
  return TEST_CASE_PRIORITY_OPTIONS.some((option) => option.value === value);
}

function isTestCaseType(value: string): value is TestCaseType {
  return TEST_CASE_TYPE_OPTIONS.some((option) => option.value === value);
}
