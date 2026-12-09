import type { ReactNode } from "react";
import type { DocNode } from "@/lib/story";

/** Draws a story written in the dashboard's editor, part by part, in the site's own type. */

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-[.45em] flex-none text-gold">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

function inline(nodes: DocNode[] | undefined): ReactNode {
  return (nodes ?? []).map((n, i) => {
    if (n.type === "hardBreak") return <br key={i} />;
    if (n.type !== "text") return null;
    let out: ReactNode = n.text;
    for (const m of n.marks ?? []) {
      if (m.type === "bold") out = <strong className="font-semibold text-[#04142a]">{out}</strong>;
      else if (m.type === "italic") out = <em>{out}</em>;
      else if (m.type === "underline") out = <u>{out}</u>;
      else if (m.type === "strike") out = <s>{out}</s>;
      else if (m.type === "link" && m.attrs?.href) {
        const href = m.attrs.href;
        const outside = /^https?:\/\//i.test(href);
        out = (
          <a href={href} {...(outside ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-[#0b3a6b] underline decoration-gold decoration-2 underline-offset-[5px] transition-colors duration-200 hover:text-[#04142a]">
            {out}
          </a>
        );
      }
    }
    return <span key={i}>{out}</span>;
  });
}

function block(n: DocNode, i: number, first: boolean): ReactNode {
  switch (n.type) {
    case "paragraph": {
      if (!n.content?.length) return null;
      return first ? (
        <p key={i} className="font-mulish text-[clamp(20px,1.7vw,24px)] leading-[1.6] text-[#04142a]">
          {inline(n.content)}
        </p>
      ) : (
        <p key={i} className="font-mulish text-[18px] leading-[1.8] text-[#082b52]/90">
          {inline(n.content)}
        </p>
      );
    }
    case "heading":
      return Number(n.attrs?.level) === 3 ? (
        <h3 key={i} className="mt-4 font-jost text-[clamp(19px,1.6vw,23px)] leading-[1.25] font-medium tracking-normal text-[#082b52] [text-wrap:initial]">
          {inline(n.content)}
        </h3>
      ) : (
        <div key={i} className="mt-6">
          <span aria-hidden="true" className="block h-0.5 w-10 bg-gold" />
          <h2 className="mt-4 font-jost text-[clamp(22px,2vw,28px)] leading-[1.2] font-normal tracking-normal text-[#082b52] uppercase [text-wrap:initial]">{inline(n.content)}</h2>
        </div>
      );
    case "blockquote":
      return (
        <blockquote key={i} className="my-4 border-l-2 border-gold pl-6 font-jost text-[clamp(22px,2.1vw,30px)] leading-[1.35] font-normal text-[#04142a] [text-wrap:initial] min-[992px]:pl-8">
          {(n.content ?? []).map((c, k) => (
            <p key={k}>{inline(c.content)}</p>
          ))}
        </blockquote>
      );
    case "bulletList":
      return (
        <ul key={i} className="grid gap-3">
          {(n.content ?? []).map((li, k) => (
            <li key={k} className="flex gap-3 font-mulish text-[18px] leading-[1.7] text-[#082b52]/90">
              <Check />
              <span className="grid gap-2">{(li.content ?? []).map((p, j) => <span key={j}>{inline(p.content)}</span>)}</span>
            </li>
          ))}
        </ul>
      );
    case "orderedList":
      return (
        <ol key={i} className="grid gap-3">
          {(n.content ?? []).map((li, k) => (
            <li key={k} className="flex gap-4 font-mulish text-[18px] leading-[1.7] text-[#082b52]/90">
              <span aria-hidden="true" className="mt-[.2em] w-6 flex-none font-jost text-[17px] text-gold tabular-nums">{String(k + 1).padStart(2, "0")}</span>
              <span className="grid gap-2">{(li.content ?? []).map((p, j) => <span key={j}>{inline(p.content)}</span>)}</span>
            </li>
          ))}
        </ol>
      );
    case "horizontalRule":
      return <hr key={i} className="my-4 border-0 border-t border-[#082b52]/15" />;
    case "image": {
      const src = String(n.attrs?.src ?? "");
      const caption = String(n.attrs?.title ?? "");
      const width = String(n.attrs?.width ?? "100");
      const align = String(n.attrs?.align ?? "center");
      const wide = width === "100";
      return (
        <figure
          key={i}
          style={{ ["--w" as string]: `${width}%` }}
          className={`my-6 min-[640px]:w-[var(--w)] ${wide ? "min-[992px]:w-[calc(100%+6rem)]" : align === "left" ? "mr-auto" : align === "right" ? "ml-auto" : "mx-auto"}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={String(n.attrs?.alt ?? "")} loading="lazy" decoding="async" className="h-auto w-full bg-[#e6ebf2]" />
          {caption && <figcaption className="mt-3 border-l-2 border-gold pl-3 font-mulish text-[14px] leading-[1.5] text-[#082b52]/70">{caption}</figcaption>}
        </figure>
      );
    }
    default:
      return null;
  }
}

export function StoryDoc({ doc }: { doc: DocNode }) {
  const blocks = doc.content ?? [];
  const firstText = blocks.findIndex((b) => b.type === "paragraph" && b.content?.length);
  return <div className="grid gap-6">{blocks.map((b, i) => block(b, i, i === firstText && firstText === 0))}</div>;
}
