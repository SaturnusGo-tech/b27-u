import type {RequirementsFinding} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import type {
  RequirementsReviewDrawerDetail,
  RequirementsReviewSectionSeverityFilter,
  RequirementsReviewZoneFindingTypeFilter,
  RequirementsReviewZoneFindingTypeFilterOption,
} from "@/modules/requirements-review/domain/review-drawer/review-drawer.types";
import type {RequirementsReviewScopeSourceReference} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";
import type {ReviewFindingSectionDashboard} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";
import type {
  ReviewItemFeedback,
  UpsertReviewItemFeedbackRequest,
} from "@/modules/requirements-review-feedback/domain/review-feedback/review-feedback.types";

export type RequirementsReviewDrawerProps = Readonly<{
  drawerDetail: RequirementsReviewDrawerDetail | null;
  sessionId: string;
  activeScopeId: string;
  sourceReferences: ReadonlyMap<string, RequirementsReviewScopeSourceReference>;
  sectionSeverityFilter: RequirementsReviewSectionSeverityFilter;
  visibleSectionFindings: readonly RequirementsFinding[];
  zoneFindingTypeFilter: RequirementsReviewZoneFindingTypeFilter;
  zoneFindingTypeFilterOptions: readonly RequirementsReviewZoneFindingTypeFilterOption[];
  zoneSeverityFilter: RequirementsReviewSectionSeverityFilter;
  visibleZoneSections: readonly ReviewFindingSectionDashboard[];
  visibleZoneFindingsCount: number;
  feedbackByItemId: ReadonlyMap<string, ReviewItemFeedback>;
  feedbackErrorByItemId: ReadonlyMap<string, string>;
  onSubmitReviewItemFeedback: (
    input: UpsertReviewItemFeedbackRequest,
  ) => void;
  onUpdateSectionSeverityFilter: (values: string[]) => void;
  onUpdateZoneFindingTypeFilter: (values: string[]) => void;
  onUpdateZoneSeverityFilter: (values: string[]) => void;
  onCloseDrawer: () => void;
}>;
