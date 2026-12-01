import type {GeneratedTestCase} from "@/modules/test-cases/domain/test-case/test-case.types";

export type EditableTestCasesSnapshot = Readonly<{
  sessionId: string;
  revision: number;
  cases: readonly GeneratedTestCase[];
  createdAt: string;
  updatedAt: string;
}>;
