import type {RequirementsReviewScopeOption} from "@/modules/requirements-review/ui/blocks/requirements-review-scope-switcher";

export type RequirementsReviewScopeOptionsProps = Readonly<{
  activeScopeId: string;
  options: readonly RequirementsReviewScopeOption[];
  onScopeChange: (scopeId: string) => void;
}>;
