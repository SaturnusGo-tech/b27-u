import {DropdownMenu, useToaster} from "@gravity-ui/uikit";

import {
  copyProgressEventDiagnosticMarkdown,
  resolveProgressEventDiagnosticMarkdown,
} from "@/modules/analysis-session/service/progress-event-diagnostic/progress-event-diagnostic.service";

import {PROGRESS_EVENT_DIAGNOSTIC_ACTIONS_COPY} from "../constants/constants";
import type {ProgressEventDiagnosticActionsProps} from "../types/types";

export function ProgressEventDiagnosticActions(
  props: ProgressEventDiagnosticActionsProps,
) {
  const toaster = useToaster();
  const markdown = resolveProgressEventDiagnosticMarkdown(props.event);
  const isCopyableDiagnostic =
    (props.event.status === "warning" || props.event.status === "failed") &&
    markdown !== null;

  const handleCopy = async (): Promise<void> => {
    try {
      await copyProgressEventDiagnosticMarkdown(props.event);
      toaster.add({
        name: `analysis-progress-diagnostic-copy-${props.event.sequence}`,
        title: PROGRESS_EVENT_DIAGNOSTIC_ACTIONS_COPY.copySuccessTitle,
        content: PROGRESS_EVENT_DIAGNOSTIC_ACTIONS_COPY.copySuccessContent,
        theme: "success",
      });
    } catch {
      toaster.add({
        name: `analysis-progress-diagnostic-copy-error-${props.event.sequence}`,
        title: PROGRESS_EVENT_DIAGNOSTIC_ACTIONS_COPY.copyErrorTitle,
        content: PROGRESS_EVENT_DIAGNOSTIC_ACTIONS_COPY.copyErrorContent,
        theme: "danger",
      });
    }
  };

  if (!isCopyableDiagnostic) {
    return null;
  }

  return (
    <div
      className="analysis-progress-listing__diagnostic-actions"
      onClick={(event) => event.stopPropagation()}
    >
      <DropdownMenu
        size="m"
        items={[
          {
            action: () => void handleCopy(),
            text: PROGRESS_EVENT_DIAGNOSTIC_ACTIONS_COPY.copyActionLabel,
          },
        ]}
      />
    </div>
  );
}
