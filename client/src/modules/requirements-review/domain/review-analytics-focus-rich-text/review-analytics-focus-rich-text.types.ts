export type ReviewAnalyticsFocusRichTextParagraph = Readonly<{
  kind: "paragraph";
  id: string;
  text: string;
}>;

export type ReviewAnalyticsFocusRichTextHeading = Readonly<{
  kind: "heading";
  id: string;
  level: 1 | 2 | 3 | 4;
  text: string;
}>;

export type ReviewAnalyticsFocusRichTextList = Readonly<{
  kind: "list";
  id: string;
  ordered: boolean;
  items: readonly string[];
}>;

export type ReviewAnalyticsFocusRichTextBlockquote = Readonly<{
  kind: "blockquote";
  id: string;
  text: string;
}>;

export type ReviewAnalyticsFocusRichTextCode = Readonly<{
  kind: "code";
  id: string;
  text: string;
}>;

export type ReviewAnalyticsFocusRichTextTable = Readonly<{
  kind: "table";
  id: string;
  caption: string | null;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
}>;

export type ReviewAnalyticsFocusRichTextRule = Readonly<{
  kind: "rule";
  id: string;
}>;

export type ReviewAnalyticsFocusRichTextSegment =
  | ReviewAnalyticsFocusRichTextParagraph
  | ReviewAnalyticsFocusRichTextHeading
  | ReviewAnalyticsFocusRichTextList
  | ReviewAnalyticsFocusRichTextBlockquote
  | ReviewAnalyticsFocusRichTextCode
  | ReviewAnalyticsFocusRichTextTable
  | ReviewAnalyticsFocusRichTextRule;
