import type {TestCaseDraft} from "@/modules/test-cases/domain/test-case-draft/test-case-draft.types";

export type TestCasePreconditionsFieldsProps = Readonly<{
  draft: TestCaseDraft;
  error?: string;
  onChange: (draft: TestCaseDraft) => void;
}>;
