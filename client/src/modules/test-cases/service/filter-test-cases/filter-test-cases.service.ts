import {
  TEST_CASE_PRIORITY_FILTER_ALL,
  TEST_CASE_TYPE_FILTER_ALL,
} from "@/modules/test-cases/constants/test-case-options/test-case-options.constants";
import type {TestCasePriorityFilter, TestCaseTypeFilter} from "@/modules/test-cases/domain/test-case-filter/test-case-filter.types";
import type {GeneratedTestCase} from "@/modules/test-cases/domain/test-case/test-case.types";

/**
 * Фильтрует `Test Cases` для модуля сгенерированных тест-кейсов.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function filterTestCases(input: Readonly<{
  cases: readonly GeneratedTestCase[];
  searchValue: string;
  priorityFilter: TestCasePriorityFilter;
  typeFilter: TestCaseTypeFilter;
}>): readonly GeneratedTestCase[] {
  const search = input.searchValue.trim().toLowerCase();

  return input.cases.filter((testCase) => {
    if (input.priorityFilter !== TEST_CASE_PRIORITY_FILTER_ALL && testCase.priority !== input.priorityFilter) return false;
    if (input.typeFilter !== TEST_CASE_TYPE_FILTER_ALL && testCase.testType !== input.typeFilter) return false;
    if (!search) return true;
    return [testCase.id, testCase.title, testCase.objective].some((value) => value.toLowerCase().includes(search));
  });
}
