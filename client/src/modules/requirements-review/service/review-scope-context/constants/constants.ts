import type {DocumentationSourceKind} from "@/modules/analysis-create/domain/documentation-source/documentation-source.types";

export const DOCUMENTATION_SOURCE_KIND_VALUES = [
  "tms",
  "wiki",
  "tracker",
  "generic",
] satisfies readonly DocumentationSourceKind[];

export const DOCUMENTATION_SOURCE_KINDS: ReadonlySet<string> = new Set(
  DOCUMENTATION_SOURCE_KIND_VALUES,
);
