import tmsLogo from "@/shared/assets/icons/test-cases.svg";
import trackerLogo from "@/shared/assets/icons/issue.svg";
import wikiLogo from "@/shared/assets/icons/document.svg";

import type {DocumentationSourceKind} from "@/modules/analysis-create/domain/documentation-source/documentation-source.types";

/**
 * Определяет `Documentation Source Brand Asset` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function resolveDocumentationSourceBrandAsset(
  sourceKind: DocumentationSourceKind,
): string | null {
  if (sourceKind === "tms") {
    return tmsLogo;
  }

  if (sourceKind === "wiki") {
    return wikiLogo;
  }

  if (sourceKind === "tracker") {
    return trackerLogo;
  }

  return null;
}
