// Thin server-function wrappers exposing the legal content as an API.
// Keep this file free of runtime helpers — those live in *.server.ts modules.

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { resolveLegalDocument } from "./legal-resolve.server";
import type { LegalDocument } from "./legal.types";

export const getLegalDocument = createServerFn({ method: "GET" })
  .validator((data) => z.enum(["impressum", "datenschutz"]).parse(data))
  .handler(async ({ data }): Promise<LegalDocument> => {
    const apiKey = process.env["ERECHT24_API_KEY"];
    return resolveLegalDocument(data, apiKey);
  });

export const getAllLegalDocuments = createServerFn({ method: "GET" }).handler(
  async (): Promise<LegalDocument[]> => {
    const apiKey = process.env["ERECHT24_API_KEY"];
    return Promise.all([
      resolveLegalDocument("impressum", apiKey),
      resolveLegalDocument("datenschutz", apiKey),
    ]);
  },
);
