import type {ReviewAnalyticsFocus} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";

export type ReviewAnalyticsFocusProps = Readonly<{
  focus: ReviewAnalyticsFocus | null;
}>;
