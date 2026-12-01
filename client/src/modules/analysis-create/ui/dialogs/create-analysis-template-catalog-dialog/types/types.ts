import type {AnalysisTemplateCatalogItem} from "@/modules/analysis-create/domain/analysis-template/analysis-template.types";
import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";

export type CreateAnalysisTemplateCatalogDialogProps = Readonly<{
  open: boolean;
  templates: readonly AnalysisTemplateCatalogItem[];
  selectedTemplateCode: AnalysisTemplateCode | null;
  mode: AnalysisMode;
  isLoading: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onSelect: (code: AnalysisTemplateCode) => void;
  onRetry: () => void;
}>;
