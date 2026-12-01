export type AnalysisScopeProgressStatus =
  | "pending"
  | "running"
  | "completed"
  | "failed"
  | "cancelled";

export type AnalysisScopeProgressDocumentationLink = Readonly<{
  documentationUrl: string;
}>;

export type AnalysisScopeProgressItem = Readonly<{
  scopeId: string;
  scopeIndex: number;
  scopesTotal: number;
  trackerKey: string;
  trackerReference: string;
  trackerTitle: string | null;
  documentationCount: number;
  documentationLinks: readonly AnalysisScopeProgressDocumentationLink[];
  status: AnalysisScopeProgressStatus;
}>;
