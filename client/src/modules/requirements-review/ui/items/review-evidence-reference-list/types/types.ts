import type {RequirementsEvidenceReference} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import type {RequirementsReviewScopeSourceReference} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";

export type ReviewEvidenceReferenceListProps = Readonly<{
  evidenceRefs: readonly RequirementsEvidenceReference[];
  fallbackSourceIds: readonly string[];
  sourceReferences: ReadonlyMap<string, RequirementsReviewScopeSourceReference>;
}>;

export type RenderableEvidenceReference = Readonly<{
  id: string;
  label: string;
  quote: string | null;
  href: string | null;
  sourceKind: RequirementsEvidenceReference["sourceKind"];
}>;
