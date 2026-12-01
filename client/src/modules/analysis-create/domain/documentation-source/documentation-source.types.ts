export type DocumentationSourceKind =
  | "tms"
  | "wiki"
  | "tracker"
  | "generic";

export type InspectedDocumentationSource = Readonly<{
  documentationUrl: string;
  sourceKind: DocumentationSourceKind;
}>;

export type InspectDocumentationSourcesRequest = Readonly<{
  documentationUrls: readonly string[];
}>;

export type InspectDocumentationSourcesResponse = Readonly<{
  sources: readonly InspectedDocumentationSource[];
}>;
