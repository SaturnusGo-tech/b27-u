import type {TestCaseStepDraft} from "@/modules/test-cases/domain/test-case-draft/test-case-draft.types";
import type {TestCaseEditorStatus} from "@/modules/test-cases/domain/test-case-editor-status/test-case-editor-status.types";

export function resolveEditorStatusLabel(status: TestCaseEditorStatus): string {
  if (status === "dirty") {
    return "Есть изменения";
  }

  if (status === "saving") {
    return "Сохранение";
  }

  if (status === "success") {
    return "Сохранено";
  }

  if (status === "error") {
    return "Требуется проверка";
  }

  return "Без изменений";
}

export function removeStepAt(
  steps: readonly TestCaseStepDraft[],
  index: number,
): TestCaseStepDraft[] {
  return steps.filter((_, stepIndex) => stepIndex !== index);
}
