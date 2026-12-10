// Server-only eRecht24 API client with an in-memory cache.
// Shared across server requests within the same worker isolate.
// Volatile — resets when the isolate is recycled or the app is redeployed.

const ERECHT24_API_BASE = "https://api.e-recht24.de/v2";

// Official eRecht24 standard plugin key for custom web clients (public value)
const ERECHT24_PLUGIN_KEY = "3jh4uhn8u69i97kj9timk466748996ikhkjhlk67plli08lhkijgh8z4363gr53v";

export type LegalTextType = "imprint" | "privacyPolicy" | "privacyPolicySocialMedia";

interface CachedLegalText {
  html: string;
  lastUpdated: string;
  type: LegalTextType;
}

const cache = new Map<LegalTextType, CachedLegalText>();

export function getCachedLegalText(type: LegalTextType): CachedLegalText | null {
  return cache.get(type) ?? null;
}

export function setCachedLegalText(type: LegalTextType, html: string, lastUpdated: string): void {
  cache.set(type, { html, lastUpdated, type });
}

export function clearLegalTextCache(type?: LegalTextType): void {
  if (type) {
    cache.delete(type);
  } else {
    cache.clear();
  }
}

export async function registerClientWithErecht24(
  apiKey: string,
  siteOrigin: string,
): Promise<{
  success: boolean;
  data?: Record<string, unknown>;
  message?: string;
  status?: number;
  details?: string;
  error?: string;
}> {
  try {
    const pushUri = `${siteOrigin}/api/erecht24/push`;
    const payload = {
      push_method: "POST",
      push_uri: pushUri,
      cms: "PixelFabrik24",
      cms_version: "1.0.0",
      plugin_name: "PixelFabrik24 Rechtstexte Connector",
      author_mail: "info@PixelFabrik24.de",
    };

    const res = await fetch(`${ERECHT24_API_BASE}/clients`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "eRecht24-api-key": apiKey,
        "eRecht24-plugin-key": ERECHT24_PLUGIN_KEY,
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const data = await res.json();
      return { success: true, data };
    }

    // 409 = client with same push URI already registered
    if (res.status === 409) {
      return { success: true, message: "Client already registered" };
    }

    const errText = await res.text();
    return { success: false, status: res.status, details: errText };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return { success: false, error: message };
  }
}

export async function fetchLegalText(
  type: LegalTextType,
  apiKey: string,
): Promise<{
  success: boolean;
  html?: string;
  lastUpdated?: string;
  error?: string;
  status?: number;
}> {
  try {
    const apiUrl = `${ERECHT24_API_BASE}/${type}`;
    const apiRes = await fetch(apiUrl, {
      headers: {
        Accept: "application/json",
        "eRecht24-api-key": apiKey,
        "eRecht24-plugin-key": ERECHT24_PLUGIN_KEY,
      },
    });

    if (!apiRes.ok) {
      const errorText = await apiRes.text();
      return { success: false, error: errorText, status: apiRes.status };
    }

    const data = await apiRes.json();
    const html = data.html_de || data.html || data.content || null;
    if (!html) {
      return { success: false, error: "NO_CONTENT" };
    }

    const lastUpdated = new Date().toISOString();
    setCachedLegalText(type, html, lastUpdated);
    return { success: true, html, lastUpdated };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return { success: false, error: message };
  }
}
