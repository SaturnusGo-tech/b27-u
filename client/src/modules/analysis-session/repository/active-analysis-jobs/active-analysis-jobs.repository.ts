import type {AnalysisActiveJobsSummary} from "@/modules/analysis-session/domain/active-analysis-jobs/active-analysis-jobs.types";
import {activeAnalysisJobsSummarySchema} from "@/modules/analysis-session/schema/active-analysis-jobs/active-analysis-jobs.schema";
import {requestJson} from "@/shared/api/http-client/http-client";

export function getActiveAnalysisJobs(): Promise<AnalysisActiveJobsSummary> {
  return requestJson({
    path: "/api/analysis/sessions/active",
    schema: activeAnalysisJobsSummarySchema,
  });
}
