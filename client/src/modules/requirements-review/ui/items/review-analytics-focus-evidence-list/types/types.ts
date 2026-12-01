import type {ReviewAnalyticsFocusEvidence} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";

export type ReviewAnalyticsFocusEvidenceListProps = Readonly<{
  label: string;
  evidence: readonly ReviewAnalyticsFocusEvidence[];
}>;

export type ReviewAnalyticsFocusEvidenceItemProps = Readonly<{
  evidence: ReviewAnalyticsFocusEvidence;
}>;
