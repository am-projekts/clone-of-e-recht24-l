import type { LegalDocument } from "@/lib/legal.types";
import { LegalBlockView } from "./legal-block";

export function LegalDocumentView({ doc }: { doc: LegalDocument }) {
  return (
    <article className="mx-auto w-full max-w-3xl px-6 pb-24 pt-14 sm:pt-20">
      <header className="border-b border-border pb-8">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
          {doc.slug === "impressum" ? "Impressum" : "Datenschutz"}
        </p>
        <h1 className="mt-3 text-pretty text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {doc.title}
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
          {doc.intro}
        </p>
        <p className="mt-6 text-xs text-muted-foreground">Stand: {doc.lastUpdated}</p>
      </header>

      {doc.html ? (
        <div
          className="mt-10 text-sm leading-relaxed text-foreground/90 [&_a]:text-primary [&_a]:underline [&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-foreground [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-5"
          dangerouslySetInnerHTML={{ __html: doc.html }}
        />
      ) : (
        <div className="mt-10 flex flex-col gap-12">
          {doc.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-8 flex flex-col gap-4">
              <h2 className="text-pretty text-lg font-semibold tracking-tight text-foreground">
                {section.heading}
              </h2>
              {section.intro ? (
                <p className="text-pretty text-sm leading-relaxed text-foreground/90">
                  {section.intro}
                </p>
              ) : null}
              <div className="flex flex-col gap-4">
                {section.blocks.map((block, i) => (
                  <LegalBlockView key={i} block={block} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </article>
  );
}
