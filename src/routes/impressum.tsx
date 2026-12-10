import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { LegalLayout } from "@/components/legal/legal-layout";
import { LegalDocumentView } from "@/components/legal/legal-document";
import { getLegalDocument } from "@/lib/legal.functions";

const impressumOptions = queryOptions({
  queryKey: ["legal", "impressum"],
  queryFn: () => getLegalDocument({ data: "impressum" }),
});

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum — PixelFabrik24" },
      {
        name: "description",
        content: "Impressum und Anbieterkennzeichnung von PixelFabrik24 gemäß § 5 TMG.",
      },
      { property: "og:title", content: "Impressum — PixelFabrik24" },
      {
        property: "og:description",
        content: "Anbieterkennzeichnung von PixelFabrik24 gemäß § 5 TMG.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(impressumOptions),
  component: ImpressumPage,
});

function ImpressumPage() {
  const fetchImpressum = useServerFn(getLegalDocument);
  const { data } = useSuspenseQuery({
    ...impressumOptions,
    queryFn: () => fetchImpressum({ data: "impressum" }),
  });

  return (
    <LegalLayout>
      <LegalDocumentView doc={data} />
    </LegalLayout>
  );
}
