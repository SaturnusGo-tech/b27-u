import {buildApiUrl} from "@/shared/config/api-base-url/api-base-url";
import type {
  ProgressEvent,
  ProgressEventType,
  ProgressStreamState,
} from "@/modules/analysis-session/domain/progress-event/progress-event.types";
import {progressEventSchema} from "@/modules/analysis-session/schema/progress-event/progress-event.schema";

const EVENT_TYPES: readonly ProgressEventType[] = [
  "session_created",
  "stage_started",
  "stage_completed",
  "analysis_scope_planned",
  "analysis_scope_started",
  "analysis_scope_completed",
  "agent_run_started",
  "agent_step_started",
  "agent_step_completed",
  "agent_step_failed",
  "agent_run_completed",
  "agent_run_failed",
  "source_read_started",
  "source_read_completed",
  "source_read_failed",
  "warning",
  "analysis_completed",
  "session_completed",
  "session_failed",
  "session_cancelled",
];

/**
 * Открывает SSE-поток прогресса анализа, маршрутизирует валидные события и возвращает функцию корректного teardown.
 * Оставляет сетевой контракт в data-access слое, чтобы UI и orchestration не работали с HTTP напрямую.
 */
export function subscribeToAnalysisProgress(params: Readonly<{
  sessionId: string;
  afterSequence: number;
  onEvent: (event: ProgressEvent) => void;
  onStateChange: (state: ProgressStreamState) => void;
}>): () => void {
  const controller = new AbortController();
  let closed = false;
  let lastSequence = params.afterSequence;
  let reconnectTimer: number | null = null;

  const connect = async () => {
    params.onStateChange(
      lastSequence === params.afterSequence ? "connecting" : "reconnecting",
    );

    try {
      const response = await fetch(
        buildApiUrl(
          `/api/analysis/sessions/${encodeURIComponent(params.sessionId)}/events/stream?afterSequence=${lastSequence}`,
        ),
        {
          headers: {
            Accept: "text/event-stream",
          },
          signal: controller.signal,
        },
      );

      if (!response.ok || !response.body) {
        throw new Error("Progress stream is unavailable");
      }

      params.onStateChange("open");
      await readEventStream(response.body, (event) => {
        lastSequence = Math.max(lastSequence, event.sequence);
        params.onEvent(event);
      });

      scheduleReconnect();
    } catch {
      if (!closed) {
        scheduleReconnect();
      }
    }
  };

  const scheduleReconnect = () => {
    if (closed || reconnectTimer !== null) {
      return;
    }

    params.onStateChange("reconnecting");
    reconnectTimer = window.setTimeout(() => {
      reconnectTimer = null;
      void connect();
    }, 1_000);
  };

  void connect();

  return () => {
    closed = true;
    controller.abort();
    if (reconnectTimer !== null) {
      window.clearTimeout(reconnectTimer);
    }
    params.onStateChange("closed");
  };
}

async function readEventStream(
  body: ReadableStream<Uint8Array>,
  onEvent: (event: ProgressEvent) => void,
): Promise<void> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let eventType = "message";
  let dataLines: string[] = [];

  const dispatch = () => {
    if (!EVENT_TYPES.includes(eventType as ProgressEventType)) {
      eventType = "message";
      dataLines = [];
      return;
    }

    const parsed = safeParseProgressEvent(dataLines.join("\n"));
    if (parsed) {
      onEvent(parsed);
    }

    eventType = "message";
    dataLines = [];
  };
  const consumeLine = (line: string) => {
    if (line === "") {
      dispatch();
    } else if (line.startsWith("event:")) {
      eventType = line.slice("event:".length).trim();
    } else if (line.startsWith("data:")) {
      dataLines.push(line.slice("data:".length).trimStart());
    }
  };

  while (true) {
    const chunk = await reader.read();

    if (chunk.done) {
      const tail = `${buffer}${decoder.decode()}`;
      if (tail) {
        consumeLine(tail.replace(/\r$/, ""));
      }
      if (dataLines.length > 0) {
        dispatch();
      }
      break;
    }

    buffer += decoder.decode(chunk.value, {stream: true});

    let lineBreakIndex = buffer.search(/\r?\n/);
    while (lineBreakIndex >= 0) {
      const line = buffer.slice(0, lineBreakIndex).replace(/\r$/, "");
      buffer = buffer.slice(lineBreakIndex + (buffer[lineBreakIndex] === "\r" ? 2 : 1));

      consumeLine(line);

      lineBreakIndex = buffer.search(/\r?\n/);
    }
  }
}

function safeParseProgressEvent(raw: string): ProgressEvent | null {
  try {
    const json = JSON.parse(raw) as unknown;
    const parsed = progressEventSchema.safeParse(json);
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
