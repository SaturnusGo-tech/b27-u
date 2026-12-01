import type {AnalysisScopeProgressItem} from "@/modules/analysis-session/domain/analysis-scope-progress/analysis-scope-progress.types";

export type AnalysisScopeProgressProps = Readonly<{
  scopes: readonly AnalysisScopeProgressItem[];
}>;
