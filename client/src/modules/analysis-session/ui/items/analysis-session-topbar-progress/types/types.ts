export type AnalysisSessionRetryOption = Readonly<{
  reference: string;
  label: string;
}>;

export type AnalysisSessionTopbarProgressProps = Readonly<{
  progressValue: number;
  progressTheme: "info" | "success" | "warning" | "danger";
  isProgressLoading: boolean;
  canOpenReview: boolean;
  canDownloadReviewReport: boolean;
  canOpenCases: boolean;
  wikiUrl: string | null;
  trackerKey: string | null;
  canRetry: boolean;
  retryOptions: readonly AnalysisSessionRetryOption[];
  isRetryPending: boolean;
  onOpenReview: () => void;
  onDownloadReviewReport: () => void;
  onOpenCases: () => void;
  onOpenWiki: () => void;
  onRetryAll: () => void;
  onRetryReference: (reference: string) => void;
}>;

export type AnalysisSessionTopbarOverflowActionsProps = Readonly<{
  canCancel: boolean;
  isCancelPending: boolean;
  onCancel: () => void;
}>;
