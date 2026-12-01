import type {
  SuggestWikiDocumentationTitleRequest,
  WikiDocumentationTitleSuggestion,
} from "@/modules/analysis-create/domain/wiki-documentation-title-suggestion/wiki-documentation-title-suggestion.types";
import {suggestWikiDocumentationTitle as suggestWikiDocumentationTitleRepository} from "@/modules/analysis-create/repository/wiki-documentation-title-suggestion/wiki-documentation-title-suggestion.repository";

export function suggestWikiDocumentationTitle(
  request: SuggestWikiDocumentationTitleRequest,
): Promise<WikiDocumentationTitleSuggestion> {
  return suggestWikiDocumentationTitleRepository(request);
}
