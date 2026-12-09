"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";

export type NewsCard = { id: string; kind: "News" | "Event" | "Blog"; iso: string; date: string; title: string; summary: string; image: string; href: string; external: boolean };

const FILTERS = ["All", "News", "Events", "Blog"] as const;

function Arrow() {
  return (
    <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
      <path d="M1 5h14M11 1l4 4-4 4" />
    </svg>
  );
}

function Meta({ n, dark }: { n: NewsCard; dark?: boolean }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-4">
      <span className="font-semibold tracking-[.12em] text-gold uppercase">{n.kind}</span>
      <time dateTime={n.iso} className={dark ? "text-white/70" : "text-[#4a6690]"}>
        {n.date}
      </time>
    </p>
  );
}

const open = (n: NewsCard) => (n.external ? { href: n.href, target: "_blank", rel: "noopener noreferrer" } : { href: n.href });

/** All the news and events: a filter, the newest story large, and the rest as a grid of cards. */
export function NewsHub({ items }: { items: NewsCard[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = items.filter((n) => filter === "All" || n.kind === (filter === "News" ? "News" : filter === "Events" ? "Event" : "Blog"));
  const [lead, ...rest] = shown;

  return (
    <div>
      <div role="group" aria-label="Show" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "min-h-11 cursor-pointer border px-6 text-[.8125rem] font-medium tracking-[.08em] uppercase transition-colors duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b7fe0]",
              filter === f ? "border-[#082b52] bg-[#082b52] text-white" : "border-[#082b52]/25 bg-white text-[#082b52] hover:border-[#082b52]",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {!lead ? (
        <p className="mt-14 max-w-[46ch] text-[17px] leading-[1.65] text-[#082b52]/80">Nothing here yet. Check back soon, or choose another filter.</p>
      ) : (
        <>
          <Link {...open(lead)} className="group mt-10 grid overflow-hidden border border-[#082b52]/12 bg-[#04142a] text-white no-underline outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b7fe0] min-[992px]:grid-cols-12">
            <div className="relative min-h-[300px] overflow-hidden min-[992px]:col-span-7 min-[992px]:min-h-[480px]">
              <Image src={lead.image} alt="" fill sizes="(max-width: 992px) 100vw, 58vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04] motion-reduce:transition-none" />
            </div>
            <div className="flex flex-col justify-center gap-5 p-7 min-[992px]:col-span-5 min-[992px]:p-12">
              <Meta n={lead} dark />
              <span aria-hidden="true" className="block h-0.5 w-10 bg-gold" />
              <h2 className="font-jost text-[length:max(22px,calc(var(--h2)*.68))] leading-[1.2] font-normal tracking-normal uppercase [text-wrap:initial]">{lead.title}</h2>
              {lead.summary && <p className="font-mulish text-[17px] leading-[1.65] text-white/80">{lead.summary}</p>}
              <span className="mt-2 inline-flex items-center gap-3 text-[.8125rem] font-medium tracking-[.08em] text-gold uppercase">
                Read more <Arrow />
              </span>
            </div>
          </Link>

          {rest.length > 0 && (
            <ul className="mt-8 grid gap-8 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-3">
              {rest.map((n) => (
                <li key={n.id}>
                  <Link {...open(n)} className="group block h-full no-underline outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b7fe0]">
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#e6ebf2]">
                      <Image src={n.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none" />
                    </div>
                    <div className="pt-5">
                      <Meta n={n} />
                      <h3 className="mt-3 text-(length:--h5) leading-(--h5-lh) font-(--h5-weight) tracking-normal text-[#082b52] [text-wrap:initial]">{n.title}</h3>
                      {n.summary && <p className="mt-3 line-clamp-3 font-mulish text-[16px] leading-[1.6] text-[#082b52]/80">{n.summary}</p>}
                      <span className="mt-4 inline-flex items-center gap-3 text-[.8125rem] font-medium tracking-[.08em] text-[#082b52] uppercase">
                        Read more <Arrow />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
