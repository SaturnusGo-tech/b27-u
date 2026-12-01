import type {ReviewResponsibilityZone} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

export type ReviewResponsibilityZonesProps = Readonly<{
  zones: readonly ReviewResponsibilityZone[];
  onOpenZoneDetails: (zone: ReviewResponsibilityZone) => void;
}>;
