import type { ReactNode } from "react";

/**
 * The text of a story, written as plain paragraphs with a blank line between them. Three marks are understood at the
 * start of a block: "## " for a subheading, "> " for a quotation, and "- " on every line for a list. The first plain
 * paragraph is set larger, as the opening of the piece.
 */
type Block = { kind: "lead" | "p" | "h" | "quote" | "list"; lines: string[] };

export function storyBlocks(body: string): Block[] {
  const blocks: Block[] = [];
  let led = false;
  for (const raw of body.replace(/\r/g, "").split(/\n{2,}/)) {
    const text = raw.trim();
    if (!text) continue;
    const lines = text.split("\n").map((l) => l.trim());
    if (text.startsWith("## ")) blocks.push({ kind: "h", lines: [text.replace(/^##\s+/, "").replace(/\n/g, " ")] });
    else if (text.startsWith("> ")) blocks.push({ kind: "quote", lines: [lines.map((l) => l.replace(/^>\s?/, "")).join(" ")] });
    else if (lines.every((l) => l.startsWith("- "))) blocks.push({ kind: "list", lines: lines.map((l) => l.replace(/^-\s+/, "")) });
    else {
      blocks.push({ kind: led ? "p" : "lead", lines: [lines.join(" ")] });
      led = true;
    }
  }
  return blocks;
}

/** Whole words in the story, for the reading time. */
export const wordCount = (body: string) => body.split(/\s+/).filter(Boolean).length;

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-[.45em] flex-none text-gold">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export function StoryBody({ body }: { body: string }) {
  const out: ReactNode[] = [];
  storyBlocks(body).forEach((b, i) => {
    if (b.kind === "lead")
      out.push(
        <p key={i} className="font-mulish text-[clamp(20px,1.7vw,24px)] leading-[1.6] text-[#04142a]">
          {b.lines[0]}
        </p>,
      );
    else if (b.kind === "p")
      out.push(
        <p key={i} className="font-mulish text-[18px] leading-[1.8] text-[#082b52]/90">
          {b.lines[0]}
        </p>,
      );
    else if (b.kind === "h")
      out.push(
        <div key={i} className="mt-6">
          <span aria-hidden="true" className="block h-0.5 w-10 bg-gold" />
          <h2 className="mt-4 font-jost text-[clamp(22px,2vw,28px)] leading-[1.2] font-normal tracking-normal text-[#082b52] uppercase [text-wrap:initial]">{b.lines[0]}</h2>
        </div>,
      );
    else if (b.kind === "quote")
      out.push(
        <blockquote key={i} className="my-4 border-l-2 border-gold pl-6 font-jost text-[clamp(22px,2.1vw,30px)] leading-[1.35] font-normal text-[#04142a] [text-wrap:initial] min-[992px]:pl-8">
          {b.lines[0]}
        </blockquote>,
      );
    else
      out.push(
        <ul key={i} className="grid gap-3">
          {b.lines.map((l, k) => (
            <li key={k} className="flex gap-3 font-mulish text-[18px] leading-[1.7] text-[#082b52]/90">
              <Check />
              <span>{l}</span>
            </li>
          ))}
        </ul>,
      );
  });
  return <div className="grid gap-6">{out}</div>;
}
