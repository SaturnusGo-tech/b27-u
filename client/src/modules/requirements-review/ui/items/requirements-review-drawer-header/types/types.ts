import type {RequirementsReviewDrawerDetail} from "@/modules/requirements-review/domain/review-drawer/review-drawer.types";

export type RequirementsReviewDrawerHeaderProps = Readonly<{
  detail: RequirementsReviewDrawerDetail;
  onClose: () => void;
}>;
