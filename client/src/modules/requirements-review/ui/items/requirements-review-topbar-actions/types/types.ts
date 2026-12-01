export type RequirementsReviewPinActionProps = Readonly<{
  isPinned: boolean;
  onTogglePinned: () => void;
}>;

export type RequirementsReviewTopIssuesActionProps = Readonly<{
  isActive: boolean;
  onToggle: () => void;
}>;

export type RequirementsReviewTopbarActionsProps = Readonly<{
  canOpenCases: boolean;
  wikiUrl: string | null;
  trackerKey: string | null;
  onOpenCases: () => void;
  onOpenWiki: () => void;
}>;
