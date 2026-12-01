import type {RequirementsQuestion} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";

export type ReviewQuestionsPanelProps = Readonly<{
  questions: readonly RequirementsQuestion[];
  onOpenQuestionDetails: (question: RequirementsQuestion) => void;
}>;
