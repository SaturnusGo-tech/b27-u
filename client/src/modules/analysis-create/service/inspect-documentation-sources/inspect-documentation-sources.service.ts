import type {
  InspectDocumentationSourcesRequest,
  InspectDocumentationSourcesResponse,
} from "@/modules/analysis-create/domain/documentation-source/documentation-source.types";
import {inspectDocumentationSources as inspectDocumentationSourcesRepository} from "@/modules/analysis-create/repository/inspect-documentation-sources/inspect-documentation-sources.repository";

/**
 * Запрашивает и нормализует `Documentation Sources` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function inspectDocumentationSources(
  request: InspectDocumentationSourcesRequest,
): Promise<InspectDocumentationSourcesResponse> {
  return inspectDocumentationSourcesRepository(request);
}
