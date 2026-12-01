import type {
  AnalysisVisualTraceSnapshot,
  AnalysisVisualTraceStreamToken,
} from "@/modules/analysis-visual-trace/domain/analysis-visual-trace.types";
import {
  analysisVisualTraceSnapshotSchema,
  analysisVisualTraceStreamTokenSchema,
} from "@/modules/analysis-visual-trace/schema/analysis-visual-trace.schema";
import {requestJson} from "@/shared/api/http-client/http-client";
import {buildApiUrl} from "@/shared/config/api-base-url/api-base-url";

export function getAnalysisVisualTraceSnapshot(
  sessionId: string,
): Promise<AnalysisVisualTraceSnapshot> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(sessionId)}/visual-trace`,
    schema: analysisVisualTraceSnapshotSchema,
  });
}

export function startAnalysisVisualTrace(
  sessionId: string,
): Promise<AnalysisVisualTraceSnapshot> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(sessionId)}/visual-trace/start`,
    schema: analysisVisualTraceSnapshotSchema,
    init: {method: "POST"},
  });
}

export function stopAnalysisVisualTrace(
  sessionId: string,
): Promise<AnalysisVisualTraceSnapshot> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(sessionId)}/visual-trace/stop`,
    schema: analysisVisualTraceSnapshotSchema,
    init: {method: "POST"},
  });
}

export function createAnalysisVisualTraceStreamToken(
  sessionId: string,
): Promise<AnalysisVisualTraceStreamToken> {
  return requestJson({
    path: `/api/analysis/sessions/${encodeURIComponent(sessionId)}/visual-trace/stream-token`,
    schema: analysisVisualTraceStreamTokenSchema,
    init: {method: "POST"},
  });
}

export async function getAnalysisVisualTraceFrame(
  frameUrl: string,
): Promise<Blob> {
  const response = await fetch(buildApiUrl(frameUrl));

  if (!response.ok) {
    throw new Error("Visual trace frame is not available");
  }

  return response.blob();
}
