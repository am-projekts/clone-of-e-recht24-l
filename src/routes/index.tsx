import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PixelFabrik24 — Digitale Lösungen & Webentwicklung" },
      {
        name: "description",
        content:
          "PixelFabrik24 entwickelt moderne, leistungsstarke Webseiten und digitale Lösungen mit Liebe zum Detail.",
      },
      {
        property: "og:title",
        content: "PixelFabrik24 — Digitale Lösungen & Webentwicklung",
      },
      {
        property: "og:description",
        content: "Moderne, leistungsstarke Webseiten und digitale Lösungen von PixelFabrik24.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="flex flex-col items-center gap-6">
          <span aria-hidden className="inline-block h-3 w-10 rounded-sm bg-primary" />
          <h1 className="text-pretty text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            PixelFabrik24
          </h1>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
            Digitale Lösungen & Webentwicklung. Impressum und Datenschutzerklärung sind über die
            API-Schnittstelle erreichbar.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/impressum"
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Impressum
            </Link>
            <Link
              to="/datenschutz"
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              Datenschutzerklärung
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
