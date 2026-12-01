import type {DocumentationSourceKind} from "@/modules/analysis-create/domain/documentation-source/documentation-source.types";

export type RequirementsReviewScopeDocumentationLink = Readonly<{
  documentationUrl: string;
  readerUrl: string;
  title: string;
  sourceKind: DocumentationSourceKind;
  previewImageUrl: string | null;
  fileExtension: string | null;
  isFileLike: boolean;
}>;

export type RequirementsReviewGeneratedDocument = Readonly<{
  title: string;
  bodyMarkdown: string;
  generatedAt: string;
  wikiUrl: string | null;
}>;

export type RequirementsReviewScopeRelatedTask = Readonly<{
  key: string;
  title: string;
  href: string | null;
}>;

export type RequirementsReviewScopeSourceReference = Readonly<{
  sourceId: string;
  label: string;
  href: string | null;
  sourceKind: DocumentationSourceKind;
}>;

export type RequirementsReviewScopeContext = Readonly<{
  documentationLinks: readonly RequirementsReviewScopeDocumentationLink[];
  relatedTasks: readonly RequirementsReviewScopeRelatedTask[];
  sourceReferences: ReadonlyMap<string, RequirementsReviewScopeSourceReference>;
}>;
