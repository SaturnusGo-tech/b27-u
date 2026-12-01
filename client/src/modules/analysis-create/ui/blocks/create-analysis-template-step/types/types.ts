import type {AnalysisTemplateCatalogItem} from "@/modules/analysis-create/domain/analysis-template/analysis-template.types";

export type CreateAnalysisTemplateStepProps = Readonly<{
  selectedTemplate: AnalysisTemplateCatalogItem | null;
  onOpenTemplateCatalog: () => void;
}>;
