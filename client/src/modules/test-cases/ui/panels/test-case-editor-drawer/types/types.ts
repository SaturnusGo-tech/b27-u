import type {RequirementsReviewScopeSourceReference} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";
import type {
  TestCaseDraft,
  TestCaseDraftErrors,
} from "@/modules/test-cases/domain/test-case-draft/test-case-draft.types";
import type {TestCaseEditorStatus} from "@/modules/test-cases/domain/test-case-editor-status/test-case-editor-status.types";

export type StepRemovalPopupState = Readonly<{
  stepIndex: number;
  anchorElement: HTMLButtonElement;
}>;

export type TestCaseEditorDrawerProps = Readonly<{
  draft: TestCaseDraft | null;
  sourceReferences: ReadonlyMap<
    string,
    RequirementsReviewScopeSourceReference
  >;
  status: TestCaseEditorStatus;
  errors: TestCaseDraftErrors;
  errorMessage: string | null;
  onChange: (draft: TestCaseDraft) => void;
  onClose: () => void;
  onSave: () => void;
}>;
