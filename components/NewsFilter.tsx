"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Kind = "News" | "Event" | "Blog";
type Filter = Kind | "All";

const Ctx = createContext<{ filter: Filter; setFilter: (f: Filter) => void }>({ filter: "All", setFilter: () => {} });

/** The kind of story being shown. The counters at the top of the page set it, and the list of stories reads it. */
export function NewsFilterProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<Filter>("All");
  return <Ctx.Provider value={{ filter, setFilter }}>{children}</Ctx.Provider>;
}

export const useNewsFilter = () => useContext(Ctx);

/**
 * The three counters in the header are also the filter: press one to see only that kind of story, press it again to see
 * them all. The page moves down to the list, whose bar says what is shown.
 */
export function NewsStats({ stats }: { stats: { kind: Kind; label: string; n: number }[] }) {
  const { filter, setFilter } = useNewsFilter();
  return (
    <div role="group" aria-label="Show only" className="grid grid-cols-3 gap-px border border-white/15 bg-white/15 min-[992px]:max-w-[540px]">
      {stats.map((s) => {
        const on = filter === s.kind;
        return (
          <button
            key={s.kind}
            type="button"
            aria-pressed={on}
            disabled={s.n === 0}
            onClick={() => {
              setFilter(on ? "All" : s.kind);
              if (!on) document.getElementById("stories")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
            }}
            className={cn(
              "group relative cursor-pointer px-5 py-5 text-left outline-none transition-colors duration-300 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0b7fe0] disabled:cursor-default min-[768px]:px-6 min-[768px]:py-6",
              on ? "bg-[#0e2a52]" : "bg-[#04142a]/80 backdrop-blur hover:bg-[#0a2145] disabled:hover:bg-[#04142a]/80",
            )}
          >
            <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-0.5 origin-left bg-gold transition-transform duration-500", on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
            <span className="block font-jost text-[clamp(30px,3vw,44px)] leading-none font-normal text-white tabular-nums">{s.n}</span>
            <span className="mt-3 block text-[11px] leading-4 font-semibold tracking-[.16em] text-gold uppercase">{s.label}</span>
          </button>
        );
      })}
    </div>
  );
}
