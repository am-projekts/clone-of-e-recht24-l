// Legal content model shared by the API and the UI.
// Pure data + types only — safe to import from client and server.

export type LegalSection = {
  id: string;
  heading: string;
  /** Optional intro paragraph shown above the list of blocks. */
  intro?: string;
  blocks: LegalBlock[];
};

export type LegalBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "definition"; rows: { term: string; detail: string }[] };

export type LegalDocument = {
  slug: "impressum" | "datenschutz";
  title: string;
  lastUpdated: string;
  intro: string;
  /** Full HTML text from the eRecht24 API. When set, it replaces the structured sections. */
  html?: string;
  sections: LegalSection[];
};
