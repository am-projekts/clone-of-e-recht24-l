// Server-only: picks eRecht24 API texts when available, otherwise the static fallback.

import { fetchLegalText, getCachedLegalText, type LegalTextType } from "./erecht24.server";
import { getDatenschutz, getImpressum } from "./legal.server";
import type { LegalDocument } from "./legal.types";

export type LegalSlug = LegalDocument["slug"];

const API_TYPE: Record<LegalSlug, LegalTextType> = {
  impressum: "imprint",
  datenschutz: "privacyPolicy",
};

function formatGermanDate(iso: string): string {
  return new Date(iso).toLocaleDateString("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export async function resolveLegalDocument(
  slug: LegalSlug,
  apiKey: string | undefined,
): Promise<LegalDocument> {
  const fallback = slug === "impressum" ? getImpressum() : getDatenschutz();
  if (!apiKey) return fallback;

  const type = API_TYPE[slug];

  const cached = getCachedLegalText(type);
  if (cached) {
    return { ...fallback, html: cached.html, lastUpdated: formatGermanDate(cached.lastUpdated) };
  }

  const result = await fetchLegalText(type, apiKey);
  if (!result.success || !result.html || !result.lastUpdated) {
    console.error(`eRecht24 fetch failed for ${type}:`, result.status ?? result.error);
    return fallback;
  }

  return { ...fallback, html: result.html, lastUpdated: formatGermanDate(result.lastUpdated) };
}
