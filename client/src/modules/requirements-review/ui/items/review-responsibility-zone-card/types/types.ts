import type {ReviewResponsibilityZone} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

export type ReviewResponsibilityZoneCardProps = Readonly<{
  zone: ReviewResponsibilityZone;
  onOpenDetails: (zone: ReviewResponsibilityZone) => void;
}>;
