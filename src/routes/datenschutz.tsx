import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { LegalLayout } from "@/components/legal/legal-layout";
import { LegalDocumentView } from "@/components/legal/legal-document";
import { getLegalDocument } from "@/lib/legal.functions";

const datenschutzOptions = queryOptions({
  queryKey: ["legal", "datenschutz"],
  queryFn: () => getLegalDocument({ data: "datenschutz" }),
});

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutzerklärung — PixelFabrik24" },
      {
        name: "description",
        content:
          "Datenschutzerklärung von PixelFabrik24 gemäß DSGVO — Ihre Rechte und unsere Verarbeitung.",
      },
      { property: "og:title", content: "Datenschutzerklärung — PixelFabrik24" },
      {
        property: "og:description",
        content: "Datenschutzerklärung von PixelFabrik24 gemäß DSGVO.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(datenschutzOptions),
  component: DatenschutzPage,
});

function DatenschutzPage() {
  const fetchDatenschutz = useServerFn(getLegalDocument);
  const { data } = useSuspenseQuery({
    ...datenschutzOptions,
    queryFn: () => fetchDatenschutz({ data: "datenschutz" }),
  });

  return (
    <LegalLayout>
      <LegalDocumentView doc={data} />
    </LegalLayout>
  );
}
