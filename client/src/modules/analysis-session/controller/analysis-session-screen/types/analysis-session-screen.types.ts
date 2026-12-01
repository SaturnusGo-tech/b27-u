import type {AnalysisProgressListingProps} from "@/modules/analysis-session/ui/blocks/analysis-progress-listing/types/types";
import type {AnalysisScopeProgressProps} from "@/modules/analysis-session/ui/blocks/analysis-scope-progress/types/types";
import type {AnalysisSessionHeaderProps} from "@/modules/analysis-session/ui/blocks/analysis-session-header/types/types";
import type {
  AnalysisSessionTopbarOverflowActionsProps,
  AnalysisSessionTopbarProgressProps,
} from "@/modules/analysis-session/ui/items/analysis-session-topbar-progress/types/types";

export type UseAnalysisSessionScreenControllerResult = Readonly<{
  isLoading: boolean;
  errorMessage: string | null;
  headerProps: AnalysisSessionHeaderProps | null;
  listingProps: AnalysisProgressListingProps | null;
  scopeProgressProps: AnalysisScopeProgressProps | null;
  topbarProgressProps: AnalysisSessionTopbarProgressProps | null;
  topbarOverflowActionsProps: AnalysisSessionTopbarOverflowActionsProps | null;
  onRetry: () => void;
}>;
