import type {
  TestCasePriority,
  TestCaseType,
} from "@/modules/test-cases/domain/test-case/test-case.types";

export type TestCasePriorityFilter = TestCasePriority | "all";
export type TestCaseTypeFilter = TestCaseType | "all";
