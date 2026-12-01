   import type {ReviewSourceReference} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

   export type ReviewDashboardSourceHelpProps = Readonly<{
     ariaLabel: string;
     title: string;
     description: string;
     references: readonly ReviewSourceReference[];
   }>;