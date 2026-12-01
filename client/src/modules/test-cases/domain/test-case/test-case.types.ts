export type TestCasePriority = "low" | "medium" | "high" | "critical";
export type TestCaseType = "functional" | "negative" | "integration" | "regression" | "boundary";

export type TestCaseStep = Readonly<{
  action: string;
  expectedResult: string;
}>;

export type GeneratedTestCase = Readonly<{
  id: string;
  title: string;
  objective: string;
  preconditions: readonly string[];
  steps: readonly TestCaseStep[];
  priority: TestCasePriority;
  testType: TestCaseType;
  sourceIds: readonly string[];
}>;
