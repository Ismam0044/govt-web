// Renders the source text blocks of articles.ts (paragraph, sub-heading, emphasised line, list).
import type { Block } from "@workspace/content/articles"

export function ArticleBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === "h") return <h3 key={i} className="mt-8 font-display text-h4 font-bold">{b.text}</h3>
        if (b.t === "strong") return <p key={i} className="mt-4 font-bold">{b.text}</p>
        if (b.t === "ol")
          return (
            <ol key={i} className="mt-4 list-[bengali] space-y-1 ps-8">
              {b.items.map((it, j) => <li key={j}>{it}</li>)}
            </ol>
          )
        return <p key={i} className="mt-4">{b.text}</p>
      })}
    </>
  )
}
