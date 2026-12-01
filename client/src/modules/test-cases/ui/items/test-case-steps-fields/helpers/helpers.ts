import type {TestCaseStepDraft} from "@/modules/test-cases/domain/test-case-draft/test-case-draft.types";

import type {TestCaseStepsFieldsProps} from "../types/types";

export function updateStep(
  props: Pick<TestCaseStepsFieldsProps, "draft" | "onChange">,
  index: number,
  nextStep: TestCaseStepDraft,
): void {
  props.onChange({
    ...props.draft,
    steps: props.draft.steps.map((step, itemIndex) =>
      itemIndex === index ? nextStep : step,
    ),
  });
}

export function emptyStep(): TestCaseStepDraft {
  return {
    action: "",
    expectedResult: "",
  };
}
