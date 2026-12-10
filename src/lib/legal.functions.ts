// Thin server-function wrappers exposing the legal content as an API.
// Keep this file free of runtime helpers — those live in legal.server.ts.

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getDatenschutz, getImpressum } from "./legal.server";
import type { LegalDocument } from "./legal.types";

const slugSchema = z.enum(["impressum", "datenschutz"]);

export const getLegalDocument = createServerFn({ method: "GET" })
  .validator((data) => slugSchema.parse(data))
  .handler(async ({ data }): Promise<LegalDocument> => {
    if (data === "impressum") return getImpressum();
    return getDatenschutz();
  });

export const getAllLegalDocuments = createServerFn({ method: "GET" }).handler(
  async (): Promise<LegalDocument[]> => [getImpressum(), getDatenschutz()],
);
