/** API requests and streams use the origin serving the workspace. */
export function buildApiUrl(path: string): string {
  const url = new URL(path, window.location.origin);
  if (url.origin !== window.location.origin || !url.pathname.startsWith("/api/")) {
    throw new Error("Expected a same-origin API path");
  }
  return url.pathname + url.search;
}

export function buildApiWebSocketUrl(path: string): string {
  const url = new URL(buildApiUrl(path), window.location.origin);
  url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
  return url.href;
}
