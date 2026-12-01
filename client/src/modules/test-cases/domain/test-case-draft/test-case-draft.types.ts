import type {
  TestCasePriority,
  TestCaseType,
} from "@/modules/test-cases/domain/test-case/test-case.types";

export type TestCaseStepDraft = {
  action: string;
  expectedResult: string;
};

export type TestCaseDraft = {
  id: string;
  title: string;
  objective: string;
  preconditions: string[];
  steps: TestCaseStepDraft[];
  priority: TestCasePriority;
  testType: TestCaseType;
  sourceIds: string[];
};

export type TestCaseDraftErrors = Partial<{
  title: string;
  objective: string;
  preconditions: string;
  steps: string;
  sourceIds: string;
}>;
