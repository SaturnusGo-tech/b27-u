export type ReviewAnalyticsFocusRichTextTone = "primary" | "secondary" | "quote";

export type ReviewAnalyticsFocusRichTextProps = Readonly<{
  text: string;
  tone?: ReviewAnalyticsFocusRichTextTone;
}>;
