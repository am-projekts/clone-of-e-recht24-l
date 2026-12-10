import type { LegalBlock } from "@/lib/legal.types";

export function LegalBlockView({ block }: { block: LegalBlock }) {
  if (block.kind === "paragraph") {
    return <p className="text-pretty text-sm leading-relaxed text-foreground/90">{block.text}</p>;
  }

  if (block.kind === "list") {
    return (
      <ul className="flex flex-col gap-2 text-sm text-foreground/90">
        {block.items.map((item, i) => (
          <li key={i} className="flex gap-3">
            <span
              aria-hidden
              className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60"
            />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <dl className="grid grid-cols-[auto,1fr] gap-x-5 gap-y-3 text-sm">
      {block.rows.map((row, i) => (
        <div className="contents" key={i}>
          <dt className="font-medium text-foreground">{row.term}</dt>
          <dd className="text-foreground/90">{row.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
