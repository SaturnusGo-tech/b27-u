   import type {
    RequirementsFinding,
    RequirementsQuestion,
  } from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
  import type {
    RequirementsReviewDashboard,
    ReviewFindingSectionDashboard,
    ReviewResponsibilityZone,
  } from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";
  import type {
    RequirementsReviewDrawerDetail,
    RequirementsReviewSectionSeverityFilter,
    RequirementsReviewZoneFindingTypeFilter,
    RequirementsReviewZoneFindingTypeFilterOption,
  } from "@/modules/requirements-review/domain/review-drawer/review-drawer.types";
  import type {
    ReviewItemFeedback,
    UpsertReviewItemFeedbackRequest,
  } from "@/modules/requirements-review-feedback/domain/review-feedback/review-feedback.types";
  import type {RequirementsReviewScopeSwitcherProps} from "@/modules/requirements-review/ui/blocks/requirements-review-scope-switcher";
  
  export type RequirementsReviewScreenContentProps = Readonly<{
    sessionId: string;
    activeScopeId: string;
    isPinned: boolean;
    scopeSwitcherProps: RequirementsReviewScopeSwitcherProps;
    dashboard: RequirementsReviewDashboard;
    topIssuesDashboard: RequirementsReviewDashboard | null;
    hasTopIssues: boolean;
    isTopIssuesActive: boolean;
    onToggleTopIssues: () => void;
    canOpenCases: boolean;
    wikiDocumentationUrl: string | null;
    trackerKey: string | null;
    drawerDetail: RequirementsReviewDrawerDetail | null;
    sectionSeverityFilter: RequirementsReviewSectionSeverityFilter;
    visibleSectionFindings: readonly RequirementsFinding[];
    zoneFindingTypeFilter: RequirementsReviewZoneFindingTypeFilter;
    zoneFindingTypeFilterOptions: readonly RequirementsReviewZoneFindingTypeFilterOption[];
    zoneSeverityFilter: RequirementsReviewSectionSeverityFilter;
    visibleZoneSections: readonly ReviewFindingSectionDashboard[];
    visibleZoneFindingsCount: number;
    feedbackByItemId: ReadonlyMap<string, ReviewItemFeedback>;
    feedbackErrorByItemId: ReadonlyMap<string, string>;
    onDownloadReviewReport: () => void;
    onOpenCases: () => void;
    onTogglePinned: () => void;
    onSubmitReviewItemFeedback: (
      input: UpsertReviewItemFeedbackRequest,
    ) => void;
    onOpenQuestionDetails: (question: RequirementsQuestion) => void;
    onOpenZoneDetails: (zone: ReviewResponsibilityZone) => void;
    onOpenSectionDetails: (section: ReviewFindingSectionDashboard) => void;
    onUpdateSectionSeverityFilter: (values: string[]) => void;
    onUpdateZoneFindingTypeFilter: (values: string[]) => void;
    onUpdateZoneSeverityFilter: (values: string[]) => void;
    onCloseDrawer: () => void;
  }>;
  
  export type UseRequirementsReviewScreenControllerResult = Readonly<{
    isLoading: boolean;
    errorMessage: string | null;
    contentProps: RequirementsReviewScreenContentProps | null;
    onRetry: () => void;
  }>;
  
  export type {
    RequirementsReviewDrawerDetail,
    RequirementsReviewSectionSeverityFilter,
    RequirementsReviewZoneFindingTypeFilter,
    RequirementsReviewZoneFindingTypeFilterOption,
  } from "@/modules/requirements-review/domain/review-drawer/review-drawer.types";
