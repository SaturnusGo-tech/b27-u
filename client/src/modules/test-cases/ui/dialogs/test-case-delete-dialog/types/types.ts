import type {GeneratedTestCase} from "@/modules/test-cases/domain/test-case/test-case.types";

export type TestCaseDeleteDialogProps = Readonly<{
  testCase: GeneratedTestCase | null;
  isDeleting: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onConfirm: () => void;
}>;
