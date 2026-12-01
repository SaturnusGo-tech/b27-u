import type {
  AnalysisPipelineDraft,
  PreviewAnalysisPipelineRequest,
} from "@/modules/analysis-create/domain/analysis-pipeline-draft/analysis-pipeline-draft.types";
import {previewAnalysisPipeline as previewAnalysisPipelineRepository} from "@/modules/analysis-create/repository/analysis-pipeline-draft/analysis-pipeline-draft.repository";

export function previewAnalysisPipeline(
  request: PreviewAnalysisPipelineRequest,
): Promise<AnalysisPipelineDraft> {
  return previewAnalysisPipelineRepository(request);
}
