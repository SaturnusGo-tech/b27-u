const BROWSER_USER_ID_STORAGE_KEY = "sova.browser-user-id.v1";
const BROWSER_USER_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/;

let volatileBrowserUserId: string | null = null;

/**
 * Возвращает устойчивый browser-scoped user id, который клиент использует для привязки сессий анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function getBrowserUserId(): string {
  const stored = readStoredBrowserUserId();
  if (stored) return stored;

  const created = createBrowserUserId();
  volatileBrowserUserId = created;
  writeStoredBrowserUserId(created);
  return created;
}

function readStoredBrowserUserId(): string | null {
  if (volatileBrowserUserId) return volatileBrowserUserId;
  if (typeof window === "undefined") return null;

  try {
    const value = window.localStorage.getItem(BROWSER_USER_ID_STORAGE_KEY)?.trim();
    if (!value || !BROWSER_USER_ID_PATTERN.test(value)) return null;
    volatileBrowserUserId = value;
    return value;
  } catch {
    return null;
  }
}

function writeStoredBrowserUserId(userId: string): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(BROWSER_USER_ID_STORAGE_KEY, userId);
  } catch {
    return;
  }
}

function createBrowserUserId(): string {
  return `browser:${createUuidV4()}`;
}

function createUuidV4(): string {
  const browserCrypto = globalThis.crypto;
  if (!browserCrypto) {
    throw new Error("Browser cryptography API is not available");
  }

  if (typeof browserCrypto.randomUUID === "function") {
    return browserCrypto.randomUUID();
  }

  const bytes = new Uint8Array(16);
  browserCrypto.getRandomValues(bytes);
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;

  return [...bytes]
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("")
    .replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
}
