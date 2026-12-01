import type {
  AnalysisPipelineDraft,
  PreviewAnalysisPipelineRequest,
} from "@/modules/analysis-create/domain/analysis-pipeline-draft/analysis-pipeline-draft.types";
import {analysisPipelineDraftSchema} from "@/modules/analysis-create/schema/analysis-pipeline-draft/analysis-pipeline-draft.schema";
import {requestJson} from "@/shared/api/http-client/http-client";

export function previewAnalysisPipeline(
  request: PreviewAnalysisPipelineRequest,
): Promise<AnalysisPipelineDraft> {
  return requestJson({
    path: "/api/analysis/sessions/pipeline-draft",
    schema: analysisPipelineDraftSchema,
    init: {
      method: "POST",
      body: JSON.stringify(request),
    },
  });
}
