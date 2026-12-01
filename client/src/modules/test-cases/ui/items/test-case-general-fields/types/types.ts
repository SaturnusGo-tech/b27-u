import type {RequirementsReviewScopeSourceReference} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";
import type {
  TestCaseDraft,
  TestCaseDraftErrors,
} from "@/modules/test-cases/domain/test-case-draft/test-case-draft.types";

export type RenderableTestCaseSource = Readonly<{
  id: string;
  label: string;
  href: string | null;
  sourceKind: RequirementsReviewScopeSourceReference["sourceKind"];
}>;

export type EditableGeneralField =
  | "title"
  | "objective"
  | "priority"
  | "testType"
  | null;

export type TestCaseSourceItemProps = Readonly<{
  source: RenderableTestCaseSource;
}>;

export type TestCaseGeneralFieldsProps = Readonly<{
  draft: TestCaseDraft;
  sourceReferences: ReadonlyMap<
    string,
    RequirementsReviewScopeSourceReference
  >;
  errors: TestCaseDraftErrors;
  onChange: (draft: TestCaseDraft) => void;
}>;
