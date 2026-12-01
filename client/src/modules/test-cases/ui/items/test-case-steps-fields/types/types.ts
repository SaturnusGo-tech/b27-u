import type {TestCaseDraft} from "@/modules/test-cases/domain/test-case-draft/test-case-draft.types";

export type TestCaseStepsFieldsProps = Readonly<{
  draft: TestCaseDraft;
  error?: string;
  onChange: (draft: TestCaseDraft) => void;
  onRequestStepRemoval: (
    stepIndex: number,
    anchorElement: HTMLButtonElement,
  ) => void;
}>;
