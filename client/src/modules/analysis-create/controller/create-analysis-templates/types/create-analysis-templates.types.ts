import type {CreateAnalysisToastNotifier} from "@/modules/analysis-create/controller/create-analysis-documentation-bindings";
import type {AnalysisTemplateCatalogItem} from "@/modules/analysis-create/domain/analysis-template/analysis-template.types";
import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";

export type UseCreateAnalysisTemplatesInput = Readonly<{
  mode: AnalysisMode;
  notify: CreateAnalysisToastNotifier;
}>;

export type UseCreateAnalysisTemplatesResult = Readonly<{
  templates: readonly AnalysisTemplateCatalogItem[];
  selectedTemplate: AnalysisTemplateCatalogItem | null;
  selectedTemplateCode: AnalysisTemplateCode | null;
  isTemplatesLoading: boolean;
  templatesErrorMessage: string | null;
  isTemplateCatalogDialogOpen: boolean;
  onTemplateCatalogDialogOpen: () => void;
  onTemplateCatalogDialogClose: () => void;
  onTemplateSelect: (code: AnalysisTemplateCode) => void;
  onTemplatesRetry: () => void;
}>;
