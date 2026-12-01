/** Resolve workspace paths and public web links before rendering a destination. */
export function sanitizeExternalHref(value: string | null | undefined): string | null {
  const input = value?.trim();
  if (!input || !/^(?:https?:\/\/|\/(?!\/))/i.test(input) || input.includes("\\")) return null;

  try {
    const url = new URL(input, window.location.origin);
    if (url.username || url.password) return null;
    if (url.protocol === "https:" || (url.protocol === "http:" && url.origin === window.location.origin)) {
      return url.href;
    }
  } catch {
    return null;
  }
  return null;
}
