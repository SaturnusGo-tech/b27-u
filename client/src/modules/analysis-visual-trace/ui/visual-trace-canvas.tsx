import {forwardRef, useCallback, useEffect, useImperativeHandle, useRef} from "react";
import {MousePointer2} from "lucide";

import type {
  AnalysisVisualTraceFrameMetadata,
  AnalysisVisualTraceStreamStatus,
} from "@/modules/analysis-visual-trace/domain/analysis-visual-trace.types";
import {decodeAnalysisVisualTraceFrame} from "@/modules/analysis-visual-trace/stream/visual-trace-frame-codec.client";

type VisualTraceCanvasProps = Readonly<{
  streamUrl: string | null;
  fallbackFrameObjectUrl: string | null;
  fit?: "contain" | "cover";
  className?: string;
  onMetadata: (metadata: AnalysisVisualTraceFrameMetadata | null) => void;
  onStatus: (status: AnalysisVisualTraceStreamStatus) => void;
}>;

export type VisualTraceCanvasHandle = Readonly<{
  getCanvas: () => HTMLCanvasElement | null;
}>;

type LastFrame = Readonly<{
  bitmap: ImageBitmap;
  metadata: AnalysisVisualTraceFrameMetadata;
}>;

type DrawMapping = Readonly<{
  scale: number;
  offsetX: number;
  offsetY: number;
  sourceWidth: number;
  sourceHeight: number;
}>;

type LucideIconNode = ReadonlyArray<readonly [
  string,
  Readonly<Record<string, string | number>>,
]>;

const MOUSE_POINTER_ICON = MousePointer2 as LucideIconNode;
const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

export const VisualTraceCanvas = forwardRef<VisualTraceCanvasHandle, VisualTraceCanvasProps>(function VisualTraceCanvas({
  streamUrl,
  fallbackFrameObjectUrl,
  fit = "contain",
  className,
  onMetadata,
  onStatus,
}: VisualTraceCanvasProps, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const lastFrameRef = useRef<LastFrame | null>(null);
  const latestPacketRef = useRef<ArrayBuffer | null>(null);
  const isDecodingRef = useRef(false);
  const socketRef = useRef<WebSocket | null>(null);
  const fallbackImageUrlRef = useRef<string | null>(null);

  useImperativeHandle(
    ref,
    () => ({
      getCanvas: () => canvasRef.current,
    }),
    [],
  );

  const redrawLastFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const frame = lastFrameRef.current;
    if (!canvas || !frame) return;
    const mapping = drawFrame(canvas, frame.bitmap, frame.metadata, fit);
    drawOverlay(overlayRef.current, frame.metadata, mapping);
  }, [fit]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const observer = new ResizeObserver(() => redrawLastFrame());
    observer.observe(canvas);

    return () => observer.disconnect();
  }, [redrawLastFrame]);

  useEffect(() => {
    if (!fallbackFrameObjectUrl) return undefined;
    if (streamUrl && socketRef.current?.readyState === WebSocket.OPEN) return undefined;
    if (fallbackImageUrlRef.current === fallbackFrameObjectUrl) return undefined;

    fallbackImageUrlRef.current = fallbackFrameObjectUrl;
    let cancelled = false;

    const image = new Image();
    image.onload = async () => {
      if (cancelled) return;
      const bitmap = await createImageBitmap(image).catch(() => null);
      if (!bitmap || cancelled) {
        bitmap?.close();
        return;
      }

      const metadata = fallbackMetadata(bitmap);
      const previous = lastFrameRef.current;
      lastFrameRef.current = {bitmap, metadata};
      onMetadata(metadata);
      requestAnimationFrame(redrawLastFrame);
      previous?.bitmap.close();
    };
    image.src = fallbackFrameObjectUrl;

    return () => {
      cancelled = true;
    };
  }, [fallbackFrameObjectUrl, onMetadata, redrawLastFrame, streamUrl]);

  useEffect(() => {
    if (!streamUrl) {
      onStatus("idle");
      return undefined;
    }

    let closedByEffect = false;
    const socket = new WebSocket(streamUrl);
    socket.binaryType = "arraybuffer";
    socketRef.current = socket;
    onStatus("connecting");

    const isCurrentSocket = () => socketRef.current === socket;

    socket.onopen = () => {
      if (isCurrentSocket()) onStatus("open");
    };
    socket.onerror = () => {
      if (isCurrentSocket() && !closedByEffect) onStatus("error");
    };
    socket.onclose = () => {
      if (!isCurrentSocket()) return;
      socketRef.current = null;
      if (!closedByEffect) onStatus("closed");
    };
    socket.onmessage = (event) => {
      if (!isCurrentSocket()) return;
      if (!(event.data instanceof ArrayBuffer)) return;
      latestPacketRef.current = event.data;
      void pumpLatestFrame();
    };

    async function pumpLatestFrame(): Promise<void> {
      if (isDecodingRef.current) return;

      const packet = latestPacketRef.current;
      if (!packet) return;

      latestPacketRef.current = null;
      isDecodingRef.current = true;

      try {
        const {metadata, imageBytes} = decodeAnalysisVisualTraceFrame(packet);
        const bitmap = await createImageBitmap(new Blob([imageBytes], {type: metadata.mime}));

        if (closedByEffect) {
          bitmap.close();
          return;
        }

        const previous = lastFrameRef.current;
        lastFrameRef.current = {bitmap, metadata};
        onMetadata(metadata);
        requestAnimationFrame(redrawLastFrame);
        previous?.bitmap.close();
      } catch {
        onStatus("error");
      } finally {
        isDecodingRef.current = false;
        if (latestPacketRef.current) void pumpLatestFrame();
      }
    }

    return () => {
      closedByEffect = true;
      socket.close(1000, "Visual trace panel closed");
      if (socketRef.current === socket) socketRef.current = null;
    };
  }, [onMetadata, onStatus, redrawLastFrame, streamUrl]);

  useEffect(
    () => () => {
      lastFrameRef.current?.bitmap.close();
      lastFrameRef.current = null;
      onMetadata(null);
    },
    [onMetadata],
  );

  return (
    <div className="analysis-visual-trace__canvas-wrap">
      <canvas
        ref={canvasRef}
        className={className}
        aria-label="Кадр визуального наблюдения за агентом SOVA"
      />
      <div ref={overlayRef} className="analysis-visual-trace__canvas-overlay" aria-hidden="true" />
    </div>
  );
});

function drawFrame(
  canvas: HTMLCanvasElement,
  bitmap: ImageBitmap,
  metadata: AnalysisVisualTraceFrameMetadata,
  fit: "contain" | "cover",
): DrawMapping {
  const rect = canvas.getBoundingClientRect();
  const cssWidth = Math.max(1, Math.floor(rect.width));
  const cssHeight = Math.max(1, Math.floor(rect.height));
  const devicePixelRatio = Math.max(1, window.devicePixelRatio || 1);
  const backingWidth = Math.max(1, Math.floor(cssWidth * devicePixelRatio));
  const backingHeight = Math.max(1, Math.floor(cssHeight * devicePixelRatio));

  if (canvas.width !== backingWidth) canvas.width = backingWidth;
  if (canvas.height !== backingHeight) canvas.height = backingHeight;

  const context = canvas.getContext("2d", {alpha: false});
  if (!context) {
    return {scale: 1, offsetX: 0, offsetY: 0, sourceWidth: bitmap.width, sourceHeight: bitmap.height};
  }

  context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  context.clearRect(0, 0, cssWidth, cssHeight);

  const sourceWidth = Math.max(1, metadata.width || bitmap.width);
  const sourceHeight = Math.max(1, metadata.height || bitmap.height);
  const scale = fit === "cover"
    ? Math.max(cssWidth / sourceWidth, cssHeight / sourceHeight)
    : Math.min(cssWidth / sourceWidth, cssHeight / sourceHeight);
  const targetWidth = Math.floor(sourceWidth * scale);
  const targetHeight = Math.floor(sourceHeight * scale);
  const targetX = Math.floor((cssWidth - targetWidth) / 2);
  const targetY = Math.floor((cssHeight - targetHeight) / 2);

  context.imageSmoothingEnabled = true;
  context.drawImage(bitmap, targetX, targetY, targetWidth, targetHeight);
  drawCanvasCursor(context, metadata, {
    scale,
    offsetX: targetX,
    offsetY: targetY,
    sourceWidth,
    sourceHeight,
  });

  return {
    scale,
    offsetX: targetX,
    offsetY: targetY,
    sourceWidth,
    sourceHeight,
  };
}

function drawCanvasCursor(
  context: CanvasRenderingContext2D,
  metadata: AnalysisVisualTraceFrameMetadata,
  mapping: DrawMapping,
): void {
  if (!metadata.cursor) return;

  const x = mapping.offsetX + metadata.cursor.x * mapping.scale;
  const y = mapping.offsetY + metadata.cursor.y * mapping.scale;
  const size = 25;

  context.save();
  context.translate(x - 2, y - 1);
  context.scale(size / 24, size / 24);
  context.lineWidth = 1.7;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.shadowColor = "rgb(0 0 0 / 0.38)";
  context.shadowBlur = 10;
  context.shadowOffsetY = 4;
  context.fillStyle = "rgb(48 108 227 / 0.98)";
  context.strokeStyle = "rgb(255 255 255 / 0.96)";

  for (const [tag, attributes] of MOUSE_POINTER_ICON) {
    if (tag !== "path" || typeof attributes.d !== "string") continue;
    const path = new Path2D(attributes.d);
    context.fill(path);
    context.stroke(path);
  }

  context.restore();
}

function drawOverlay(
  overlay: HTMLDivElement | null,
  metadata: AnalysisVisualTraceFrameMetadata,
  mapping: DrawMapping,
): void {
  if (!overlay) return;

  overlay.replaceChildren();

  if (metadata.cursor) {
    const cursor = document.createElement("div");
    cursor.className = "analysis-visual-trace__cursor";
    cursor.style.left = `${mapping.offsetX + metadata.cursor.x * mapping.scale}px`;
    cursor.style.top = `${mapping.offsetY + metadata.cursor.y * mapping.scale}px`;
    cursor.appendChild(createMousePointerIcon());
    overlay.appendChild(cursor);
  }
}

function createMousePointerIcon(): SVGSVGElement {
  const svg = document.createElementNS(SVG_NAMESPACE, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "currentColor");
  svg.setAttribute("stroke", "rgb(255 255 255 / 0.95)");
  svg.setAttribute("stroke-width", "1.4");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  for (const [tag, attributes] of MOUSE_POINTER_ICON) {
    const element = document.createElementNS(SVG_NAMESPACE, tag);
    for (const [name, value] of Object.entries(attributes)) {
      element.setAttribute(name, String(value));
    }
    svg.appendChild(element);
  }

  return svg;
}

function fallbackMetadata(bitmap: ImageBitmap): AnalysisVisualTraceFrameMetadata {
  return {
    protocolVersion: 1,
    type: "frame",
    sessionId: "00000000-0000-4000-8000-000000000000",
    sequence: 0,
    source: "screenshot_fallback",
    mime: "image/jpeg",
    width: bitmap.width,
    height: bitmap.height,
    deviceScaleFactor: 1,
    pageScaleFactor: 1,
    scrollOffsetX: 0,
    scrollOffsetY: 0,
    browserState: "live",
    action: null,
    taskKey: null,
    url: null,
    title: null,
    cursor: null,
    focus: null,
    capturedAt: new Date().toISOString(),
    sentAtEpochMs: Date.now(),
  };
}
