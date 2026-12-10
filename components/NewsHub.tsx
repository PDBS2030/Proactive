"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type NewsCard = {
  id: string;
  kind: "News" | "Event" | "Blog";
  iso: string;
  date: string;
  day: string;
  mon: string;
  title: string;
  summary: string;
  image: string;
  href: string;
  external: boolean;
  author?: string;
};

const FILTERS = [
  { key: "All", label: "All" },
  { key: "News", label: "News" },
  { key: "Event", label: "Events" },
  { key: "Blog", label: "Blog" },
] as const;
type Filter = (typeof FILTERS)[number]["key"];

const PAGE = 9;

function Arrow() {
  return (
    <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
      <path d="M1 5h14M11 1l4 4-4 4" />
    </svg>
  );
}

const open = (n: NewsCard) => (n.external ? { href: n.href, target: "_blank", rel: "noopener noreferrer" } : { href: n.href });

/**
 * All the stories: a bar that stays under the header with the kind of story and a search, then the cards in a grid
 * that shows nine at a time. The story in the spotlight above is left out of the grid while every kind is shown, so
 * it does not appear twice.
 */
export function NewsHub({ items, spotlightId }: { items: NewsCard[]; spotlightId: string }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [count, setCount] = useState(PAGE);
  const root = useRef<HTMLDivElement>(null);

  // the bar sits just under the fixed header, whatever the header's height is at this width
  useEffect(() => {
    const set = () => {
      const h = document.querySelector("header")?.getBoundingClientRect().height ?? 86;
      root.current?.style.setProperty("--hdr", `${Math.round(h)}px`);
    };
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { All: items.length, News: 0, Event: 0, Blog: 0 };
    for (const n of items) c[n.kind] += 1;
    return c;
  }, [items]);

  const q = query.trim().toLowerCase();
  const shown = items.filter(
    (n) =>
      (filter === "All" ? n.id !== spotlightId || q !== "" : n.kind === filter) &&
      (!q || `${n.title} ${n.summary} ${n.author ?? ""}`.toLowerCase().includes(q)),
  );
  const visible = shown.slice(0, count);

  return (
    <div ref={root}>
      {/* the bar stays under the header while the cards go by */}
      <div className="sticky top-[var(--hdr,86px)] z-20 -mx-4 border-y border-[#082b52]/12 bg-white/95 px-4 backdrop-blur min-[768px]:-mx-[124px] min-[768px]:px-[124px]">
        <div className="mx-auto flex w-full max-w-[1680px] flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3">
          <div role="group" aria-label="Show" className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                onClick={() => {
                  setFilter(f.key);
                  setCount(PAGE);
                }}
                className={cn(
                  "inline-flex min-h-11 cursor-pointer items-center gap-2 border px-5 text-[.8125rem] font-medium tracking-[.08em] uppercase transition-colors duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b7fe0]",
                  filter === f.key ? "border-[#04142a] bg-[#04142a] text-white" : "border-transparent text-[#082b52] hover:border-[#082b52]/30",
                )}
              >
                {f.label}
                <span className={cn("text-[11px] tabular-nums", filter === f.key ? "text-gold" : "text-[#082b52]/50")}>{counts[f.key]}</span>
              </button>
            ))}
          </div>
          <div className="relative w-full min-[640px]:w-[280px]">
            <label htmlFor="news-search" className="sr-only">
              Search the stories
            </label>
            <input
              id="news-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCount(PAGE);
              }}
              placeholder="Search"
              className="h-11 w-full border border-[#082b52]/25 bg-white px-4 pr-10 text-[15px] text-[#082b52] outline-none transition-colors duration-200 placeholder:text-[#082b52]/45 hover:border-[#082b52]/50 focus:border-gold [&::-webkit-search-cancel-button]:hidden"
            />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#082b52" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 opacity-60">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 5 5" />
            </svg>
          </div>
        </div>
      </div>

      <p role="status" aria-live="polite" className="mt-8 text-right text-xs leading-4 tracking-[.15em] text-[#082b52] uppercase">
        <span className="font-semibold">{shown.length}</span> {shown.length === 1 ? "story" : "stories"}
      </p>

      {visible.length === 0 ? (
        <div className="mt-6 border border-dashed border-[#082b52]/25 px-6 py-16 text-center">
          <p className="font-jost text-[24px] text-[#04142a]">Nothing matches</p>
          <p className="mx-auto mt-2 max-w-[44ch] text-[16px] leading-[1.6] text-[#082b52]/75">Try another word, or choose All to see every story.</p>
          <button
            type="button"
            onClick={() => {
              setFilter("All");
              setQuery("");
            }}
            className="mt-6 inline-flex min-h-11 cursor-pointer items-center justify-center border border-[#082b52] px-6 text-[.8125rem] font-medium tracking-[.08em] text-[#082b52] uppercase outline-none transition-colors duration-300 hover:bg-[#082b52] hover:text-white focus-visible:bg-[#082b52] focus-visible:text-white"
          >
            Show everything
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid gap-x-8 gap-y-14 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-3">
          {visible.map((n) => (
            <li key={n.id}>
              <Link {...open(n)} className="group block h-full no-underline outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b7fe0]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e6ebf2]">
                  <Image src={n.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#04142a]/55 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute top-0 left-0 bg-[#04142a] px-3.5 py-2 text-[11px] leading-none font-semibold tracking-[.16em] text-gold uppercase">{n.kind === "Event" ? "Event" : n.kind}</span>
                  {n.kind === "Event" && (
                    <span aria-hidden="true" className="absolute right-0 bottom-0 grid min-w-16 bg-white px-3 py-2 text-center">
                      <span className="font-jost text-[26px] leading-none text-[#04142a]">{n.day}</span>
                      <span className="mt-1 text-[10px] font-semibold tracking-[.18em] text-gold uppercase">{n.mon}</span>
                    </span>
                  )}
                </div>
                <div className="border-b border-[#082b52]/12 pt-6 pb-7 transition-colors duration-300 group-hover:border-gold">
                  <p className="flex flex-wrap items-center gap-x-3 text-xs leading-4 text-[#4a6690]">
                    <time dateTime={n.iso}>{n.date}</time>
                    {n.author && <span>By {n.author}</span>}
                  </p>
                  <h3 className="mt-3 font-jost text-[clamp(20px,1.7vw,25px)] leading-[1.22] font-normal tracking-normal text-[#04142a] [text-wrap:initial]">{n.title}</h3>
                  {n.summary && <p className="mt-3 line-clamp-3 font-mulish text-[16px] leading-[1.65] text-[#082b52]/80">{n.summary}</p>}
                  <span className="mt-5 inline-flex items-center gap-3 text-[.8125rem] font-medium tracking-[.08em] text-[#082b52] uppercase">
                    Read more <Arrow />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {shown.length > count && (
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() => setCount((c) => c + PAGE)}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center bg-[#082b52] px-8 text-[.8125rem] font-medium tracking-[.08em] text-white uppercase outline-none transition-colors duration-200 hover:bg-[#04142a] focus-visible:ring-2 focus-visible:ring-[#2356e5]/60"
          >
            Load more
          </button>
        </div>
      )}
    </div>
  );
}
