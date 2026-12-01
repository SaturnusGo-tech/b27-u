import type {ProgressEvent} from "@/modules/analysis-session/domain/progress-event/progress-event.types";

const DIAGNOSTIC_MARKDOWN_PAYLOAD_KEY = "diagnosticMarkdown";

export function resolveProgressEventDiagnosticMarkdown(
  event: ProgressEvent,
): string | null {
  const markdown = event.payload?.[DIAGNOSTIC_MARKDOWN_PAYLOAD_KEY];

  return typeof markdown === "string" && markdown.trim()
    ? markdown
    : null;
}

export async function copyProgressEventDiagnosticMarkdown(
  event: ProgressEvent,
): Promise<void> {
  const markdown = resolveProgressEventDiagnosticMarkdown(event);

  if (!markdown) {
    throw new Error("Diagnostic markdown is not available for this progress event");
  }

  if (!navigator.clipboard?.writeText) {
    throw new Error("Clipboard API is not available in the current browser context");
  }

  await navigator.clipboard.writeText(markdown);
}
