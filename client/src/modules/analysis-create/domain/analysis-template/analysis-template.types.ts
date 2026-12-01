import type {AnalysisMode} from "@/shared/domain/analysis-mode/analysis-mode.types";
import type {AnalysisTemplateCode} from "@/shared/domain/analysis-template-code/analysis-template-code.types";

export type AnalysisTemplateCatalogItem = Readonly<{
  code: AnalysisTemplateCode;
  version: string;
  title: string;
  description: string;
  isDefault: boolean;
  supportedModes: readonly AnalysisMode[];
}>;
