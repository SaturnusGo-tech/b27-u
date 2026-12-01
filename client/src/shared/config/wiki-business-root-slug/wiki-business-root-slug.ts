const rawWikiBusinessDocumentationRootSlug = String(
  import.meta.env.VITE_WIKI_BUSINESS_DOCUMENTATION_ROOT_SLUG ?? "",
).trim();

const DEFAULT_WIKI_BUSINESS_DOCUMENTATION_ROOT_SLUG =
  "docs";

export function getWikiBusinessDocumentationRootSlug(): string {
  return (
    rawWikiBusinessDocumentationRootSlug ||
    DEFAULT_WIKI_BUSINESS_DOCUMENTATION_ROOT_SLUG
  );
}
