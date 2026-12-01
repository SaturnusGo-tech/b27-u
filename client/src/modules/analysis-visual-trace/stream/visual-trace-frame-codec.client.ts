import type {AnalysisVisualTraceFrameMetadata} from "@/modules/analysis-visual-trace/domain/analysis-visual-trace.types";

const HEADER_LENGTH_BYTES = 4;
const MAX_HEADER_BYTES = 64 * 1024;

export function decodeAnalysisVisualTraceFrame(
  message: ArrayBuffer,
): Readonly<{metadata: AnalysisVisualTraceFrameMetadata; imageBytes: ArrayBuffer}> {
  if (message.byteLength <= HEADER_LENGTH_BYTES) {
    throw new Error("Visual trace frame packet is too small");
  }

  const view = new DataView(message);
  const headerLength = view.getUint32(0, false);

  if (headerLength <= 0 || headerLength > MAX_HEADER_BYTES) {
    throw new Error(`Invalid visual trace frame header length: ${headerLength}`);
  }

  const imageOffset = HEADER_LENGTH_BYTES + headerLength;
  if (imageOffset >= message.byteLength) {
    throw new Error("Visual trace frame image payload is empty");
  }

  const headerBytes = new Uint8Array(message, HEADER_LENGTH_BYTES, headerLength);
  const metadata = JSON.parse(new TextDecoder().decode(headerBytes)) as AnalysisVisualTraceFrameMetadata;

  if (metadata.protocolVersion !== 1 || metadata.type !== "frame") {
    throw new Error("Unsupported visual trace frame protocol");
  }

  if (metadata.mime !== "image/jpeg" && metadata.mime !== "image/png") {
    throw new Error(`Unsupported visual trace frame mime: ${metadata.mime}`);
  }

  return {
    metadata,
    imageBytes: message.slice(imageOffset),
  };
}
