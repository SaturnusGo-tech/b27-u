import type {
  SuggestWikiDocumentationTitleRequest,
  WikiDocumentationTitleSuggestion,
} from "@/modules/analysis-create/domain/wiki-documentation-title-suggestion/wiki-documentation-title-suggestion.types";
import {wikiDocumentationTitleSuggestionSchema} from "@/modules/analysis-create/schema/wiki-documentation-title-suggestion/wiki-documentation-title-suggestion.schema";
import {requestJson} from "@/shared/api/http-client/http-client";

export function suggestWikiDocumentationTitle(
  request: SuggestWikiDocumentationTitleRequest,
): Promise<WikiDocumentationTitleSuggestion> {
  return requestJson({
    path: "/api/analysis/sessions/wiki-title-suggestion",
    schema: wikiDocumentationTitleSuggestionSchema,
    init: {
      method: "POST",
      body: JSON.stringify(request),
    },
  });
}
