export const UTM_STORAGE_KEY = "xmas_utms";

const EXTRA_TRACKING_KEYS = new Set([
  "src",
  "sck",
  "fbclid",
  "source",
  "trackingLinkId",
  "a",
]);

function isPermittedTrackingKey(key: string): boolean {
  return /^utm_[a-z0-9_]+$/i.test(key) || EXTRA_TRACKING_KEYS.has(key);
}

/** Extracts only permitted campaign/attribution query params, ignoring personal fields. */
export function extractTrackingParams(search: string): Record<string, string> {
  const result: Record<string, string> = {};
  const incoming = new URLSearchParams(search);
  for (const [key, value] of incoming) {
    const trimmed = value.trim();
    if (isPermittedTrackingKey(key) && trimmed) {
      result[key] = trimmed.slice(0, 512);
    }
  }
  return result;
}

function readTrackingFromStorage(storage: Storage | undefined): Record<string, string> {
  if (!storage) return {};
  try {
    const raw = storage.getItem(UTM_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const cleaned: Record<string, string> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (isPermittedTrackingKey(key) && typeof value === "string" && value.trim()) {
        cleaned[key] = value.trim().slice(0, 512);
      }
    }
    return cleaned;
  } catch {
    return {};
  }
}

function writeTrackingToStorage(storage: Storage | undefined, params: Record<string, string>): void {
  if (!storage) return;
  try {
    storage.setItem(UTM_STORAGE_KEY, JSON.stringify(params));
  } catch {
    /* ignore storage quota / privacy mode errors */
  }
}

/** Loads persisted campaign parameters from sessionStorage first, then localStorage. */
export function loadStoredTrackingParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const fromSession = readTrackingFromStorage(window.sessionStorage);
  if (Object.keys(fromSession).length > 0) return fromSession;
  return readTrackingFromStorage(window.localStorage);
}

/** Captures campaign params from the URL and saves them to sessionStorage and localStorage. */
export function captureTrackingParams(pageSearch?: string): Record<string, string> {
  const rawSearch = pageSearch ?? (typeof window !== "undefined" ? window.location.search : "");
  const fromUrl = extractTrackingParams(rawSearch);
  const stored = loadStoredTrackingParams();
  if (Object.keys(fromUrl).length === 0) return stored;

  const merged = { ...stored, ...fromUrl };
  if (typeof window !== "undefined") {
    writeTrackingToStorage(window.sessionStorage, merged);
    writeTrackingToStorage(window.localStorage, merged);
  }
  return merged;
}

/** Merge only campaign identifiers (from URL or stored xmas_utms fallback), never personal fields. */
export function withCheckoutTracking(checkoutHref: string, pageSearch?: string): string {
  const checkout = new URL(checkoutHref);
  const rawSearch = pageSearch ?? (typeof window !== "undefined" ? window.location.search : "");
  const fromUrl = extractTrackingParams(rawSearch);
  const params = Object.keys(fromUrl).length > 0 ? fromUrl : loadStoredTrackingParams();

  for (const [key, value] of Object.entries(params)) {
    checkout.searchParams.set(key, value);
  }
  return checkout.toString();
}

/** Called at click time so UTMs persist even after reloads or external tracker mutations. */
export function preserveCheckoutTracking(link: HTMLAnchorElement): void {
  if (typeof window !== "undefined") {
    captureTrackingParams(window.location.search);
    link.href = withCheckoutTracking(link.href, window.location.search);
    return;
  }
  link.href = withCheckoutTracking(link.href, "");
}
