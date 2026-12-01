import type {
  RequirementsReviewGeneratedDocument,
  RequirementsReviewScopeContext,
} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";
import type {AnalysisAgentRunMetadata} from "@/shared/domain/agent-mode";

   export type RequirementsReviewScopeOption = Readonly<{
     scopeId: string;
     trackerKey: string;
     trackerTitle: string | null;
     documentationCount: number;
   }>;
   
   export type RequirementsReviewScopeSwitcherProps = Readonly<{
     activeScopeId: string;
     options: readonly RequirementsReviewScopeOption[];
  context: RequirementsReviewScopeContext;
  generatedDocument: RequirementsReviewGeneratedDocument | null;
  agentMode: AnalysisAgentRunMetadata;
  reviewModeLabel: string;
     selectedTemplateTitle: string;
     onScopeChange: (scopeId: string) => void;
   }>;
