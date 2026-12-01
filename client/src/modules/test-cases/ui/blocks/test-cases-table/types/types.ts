import type {GeneratedTestCase} from "@/modules/test-cases/domain/test-case/test-case.types";

export type TestCasesTableProps = Readonly<{
  cases: readonly GeneratedTestCase[];
  selectedCaseId: string | null;
  emptyMessage: string;
  onEdit: (testCase: GeneratedTestCase) => void;
  onDelete: (testCase: GeneratedTestCase) => void;
}>;
