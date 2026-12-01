import type {
  InspectDocumentationSourcesRequest,
  InspectDocumentationSourcesResponse,
} from "@/modules/analysis-create/domain/documentation-source/documentation-source.types";
import {documentationSourceInspectionResponseSchema} from "@/modules/analysis-create/schema";
import {requestJson} from "@/shared/api/http-client/http-client";

/**
 * Запрашивает и нормализует `Documentation Sources` через backend API в контуре сценария запуска анализа.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function inspectDocumentationSources(
  request: InspectDocumentationSourcesRequest,
): Promise<InspectDocumentationSourcesResponse> {
  return requestJson({
    path: "/api/analysis/documentation-sources/inspect",
    schema: documentationSourceInspectionResponseSchema,
    init: {
      method: "POST",
      body: JSON.stringify(request),
    },
  });
}
