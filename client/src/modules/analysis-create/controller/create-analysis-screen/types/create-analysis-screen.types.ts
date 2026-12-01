import type {CreateAnalysisFormProps} from "@/modules/analysis-create/ui/create-analysis-form";

export type UseCreateAnalysisScreenControllerResult = Readonly<{
  isPending: boolean;
  formProps: CreateAnalysisFormProps;
}>;
