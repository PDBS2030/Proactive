"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useNewsFilter } from "@/components/NewsFilter";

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

const LABEL = { News: "News", Event: "Events", Blog: "Blog posts" } as const;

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
 * All the stories, in a grid that shows nine at a time. The counters at the top of the page choose the kind of story. The
 * story in the spotlight is left out of the grid while every kind is shown, so it does not appear twice.
 */
export function NewsHub({ items, spotlightId }: { items: NewsCard[]; spotlightId: string }) {
  const { filter, setFilter } = useNewsFilter();
  const [count, setCount] = useState(PAGE);

  const shown = items.filter((n) => (filter === "All" ? n.id !== spotlightId : n.kind === filter));
  const visible = shown.slice(0, count);

  // with only the spotlight story there is nothing more to list
  if (filter === "All" && shown.length === 0) return null;

  return (
    <div>
      {filter !== "All" && (
        <p role="status" aria-live="polite" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs leading-4 tracking-[.15em] text-[#082b52] uppercase">
          <span>
            Showing <span className="font-semibold text-gold">{LABEL[filter]}</span> · {shown.length}
          </span>
          <button
            type="button"
            onClick={() => {
              setFilter("All");
              setCount(PAGE);
            }}
            className="min-h-11 cursor-pointer text-[11px] font-semibold tracking-[.14em] text-[#082b52] uppercase underline decoration-gold decoration-2 underline-offset-[5px] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b7fe0]"
          >
            Show all
          </button>
        </p>
      )}

      {visible.length === 0 ? (
        <div className="mt-6 border border-dashed border-[#082b52]/25 px-6 py-16 text-center">
          <p className="font-jost text-[24px] text-[#04142a]">Nothing here yet</p>
          <p className="mx-auto mt-2 max-w-[44ch] text-[16px] leading-[1.6] text-[#082b52]/75">There are no stories of this kind yet. Check back soon.</p>
          <button
            type="button"
            onClick={() => {
              setFilter("All");
            }}
            className="mt-6 inline-flex min-h-11 cursor-pointer items-center justify-center border border-[#082b52] px-6 text-[.8125rem] font-medium tracking-[.08em] text-[#082b52] uppercase outline-none transition-colors duration-300 hover:bg-[#082b52] hover:text-white focus-visible:bg-[#082b52] focus-visible:text-white"
          >
            Show everything
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-x-8 gap-y-14 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-3">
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
