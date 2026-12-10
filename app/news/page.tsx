import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { pageMeta } from "@/lib/seo";
import { AboutCta } from "@/components/AboutCta";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NewsHub, type NewsCard } from "@/components/NewsHub";
import { ui } from "@/components/PageIntro";
import { HERO_H1 } from "@/lib/heroType";
import { getNews } from "@/lib/db";
import { FALLBACK_IMAGE, longDate, newsPath } from "@/lib/news";

export const metadata: Metadata = pageMeta({
  title: "News & Events",
  description: "News from PDBS, the events we host and attend, and writing from our team: finished projects, new people and what is happening across Maryland and DC.",
  path: "/news",
});

const day = new Intl.DateTimeFormat("en-US", { day: "numeric", timeZone: "UTC" });
const mon = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

function Arrow() {
  return (
    <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
      <path d="M1 5h14M11 1l4 4-4 4" />
    </svg>
  );
}

/** The page shell is built ahead; the stories are read when the page is asked for, so "coming up" is always as of today. */
export default function NewsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="offerings-vars relative bg-white text-[#082b52]">
        <Suspense fallback={<div aria-hidden="true" className="min-h-[100svh] bg-[#04142a]" />}>
          <NewsContent />
        </Suspense>
        <AboutCta heading="Have a project in mind?" />
      </main>
      <Footer />
    </>
  );
}

async function NewsContent() {
  await connection();
  const today = new Date().toISOString().slice(0, 10);
  const items = await getNews();
  const cards: NewsCard[] = items.map((n) => {
    const d = new Date(`${n.date}T00:00:00Z`);
    return {
      id: n.id,
      kind: n.kind,
      iso: n.date,
      date: longDate(n.date),
      day: day.format(d),
      mon: mon.format(d),
      title: n.title,
      summary: n.summary,
      image: n.image || FALLBACK_IMAGE,
      href: n.href || newsPath(n),
      external: /^https?:\/\//.test(n.href),
      author: n.author,
    };
  });

  // the spotlight is the newest story that has already happened; an event still to come is shown under "Coming up" instead
  const spotlight = cards.find((c) => c.iso <= today) ?? cards[0];
  const upcoming = cards
    .filter((c) => c.kind === "Event" && c.iso >= today)
    .sort((a, b) => a.iso.localeCompare(b.iso))
    .slice(0, 3);
  const count = (k: NewsCard["kind"]) => cards.filter((c) => c.kind === k).length;
  const stats = [
    { n: count("News"), label: "News" },
    { n: count("Event"), label: "Events" },
    { n: count("Blog"), label: "Blog posts" },
  ];

  return (
    <>
        <section aria-labelledby="news-title" className="relative isolate overflow-hidden bg-[#04142a] px-4 pt-[132px] pb-[170px] text-white min-[768px]:px-[124px] min-[768px]:pt-[150px] min-[768px]:pb-[210px]">
          {/* a fine drawing grid, faint, that fades towards the foot; a cold light from the upper right */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
          <span aria-hidden="true" className="pointer-events-none absolute -top-40 -right-24 -z-10 size-[640px] rounded-full bg-[#2356e5]/25 blur-[130px]" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-52 -left-40 -z-10 size-[520px] rounded-full bg-[#b58f48]/15 blur-[130px]" />
          <div className="mx-auto grid w-full max-w-[1680px] items-end gap-12 min-[992px]:grid-cols-12 min-[992px]:gap-x-16">
            <div className="min-[992px]:col-span-7">
              <p className={ui.eyebrow}>PDBS News &amp; Events</p>
              <h1 id="news-title" className={`${HERO_H1} mt-5`}>
                What&rsquo;s happening
                <br />
                at PDBS
              </h1>
              <span aria-hidden="true" className="mt-7 block h-0.5 w-14 bg-gold" />
              <p className={`mt-8 max-w-[50ch] ${ui.lead} text-white/85`}>Finished projects, the people joining us, and the events we host and attend across Maryland and Washington, D.C.</p>
            </div>
            <dl className="grid grid-cols-3 gap-px self-end border border-white/15 bg-white/15 min-[992px]:col-span-5 min-[992px]:max-w-[520px] min-[992px]:justify-self-end">
              {stats.map((s) => (
                <div key={s.label} className="bg-[#04142a]/80 px-5 py-5 backdrop-blur min-[768px]:px-6 min-[768px]:py-6">
                  <dd className="font-jost text-[clamp(30px,3vw,44px)] leading-none font-normal text-white tabular-nums">{s.n}</dd>
                  <dt className="mt-3 text-[11px] leading-4 font-semibold tracking-[.16em] text-gold uppercase">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {spotlight && (
          <section aria-label="In the spotlight" className="relative z-10 -mt-[110px] px-4 min-[768px]:-mt-[140px] min-[768px]:px-[124px]">
            <div className="mx-auto w-full max-w-[1680px]">
              <Link
                href={spotlight.href}
                {...(spotlight.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group relative block min-h-[460px] overflow-hidden bg-[#04142a] text-white no-underline shadow-[0_50px_90px_-50px_rgba(2,10,22,.8)] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b7fe0] min-[992px]:min-h-[560px]"
              >
                <Image src={spotlight.image} alt="" fill priority sizes="(max-width: 1680px) 100vw, 1680px" quality={85} className="object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.035] motion-reduce:transition-none" />
                <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(2,10,22,.94)_0%,rgba(4,20,42,.72)_38%,rgba(4,20,42,.15)_72%,rgba(4,20,42,.35)_100%)]" />
                <span className="absolute top-0 left-0 bg-gold px-4 py-2.5 text-[11px] leading-none font-semibold tracking-[.18em] text-[#04142a] uppercase">Latest</span>
                <div className="absolute inset-x-0 bottom-0 grid gap-6 p-6 min-[768px]:p-10 min-[992px]:grid-cols-12 min-[992px]:items-end min-[992px]:p-14">
                  <div className="min-[992px]:col-span-8">
                    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs leading-4">
                      <span className="font-semibold tracking-[.16em] text-gold uppercase">{spotlight.kind}</span>
                      <span aria-hidden="true" className="h-3 w-px bg-white/30" />
                      <time dateTime={spotlight.iso} className="text-white/80">
                        {spotlight.date}
                      </time>
                      {spotlight.author && (
                        <>
                          <span aria-hidden="true" className="h-3 w-px bg-white/30" />
                          <span className="text-white/80">By {spotlight.author}</span>
                        </>
                      )}
                    </p>
                    <h2 className="mt-5 font-jost text-[clamp(26px,3.4vw,52px)] leading-[1.08] font-normal tracking-normal uppercase [text-wrap:balance]">{spotlight.title}</h2>
                    {spotlight.summary && <p className="mt-5 max-w-[56ch] font-mulish text-[clamp(16px,1.25vw,19px)] leading-[1.6] text-white/80">{spotlight.summary}</p>}
                  </div>
                  <span className="inline-flex items-center gap-3 text-[.8125rem] font-medium tracking-[.08em] text-gold uppercase min-[992px]:col-span-4 min-[992px]:justify-self-end">
                    Read the story <Arrow />
                  </span>
                </div>
              </Link>
            </div>
          </section>
        )}

        {upcoming.length > 0 && (
          <section aria-labelledby="upcoming-title" className="px-4 pt-16 min-[768px]:px-[124px] min-[768px]:pt-[96px]">
            <div className="mx-auto w-full max-w-[1680px]">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className={ui.eyebrow}>Mark the date</p>
                  <h2 id="upcoming-title" className={`${ui.title} mt-3 text-[#082b52]`}>
                    Coming up
                  </h2>
                </div>
              </div>
              <ul className="mt-10 grid gap-5 min-[768px]:grid-cols-2 min-[1100px]:grid-cols-3">
                {upcoming.map((e) => (
                  <li key={e.id}>
                    <Link
                      href={e.href}
                      {...(e.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group grid h-full grid-cols-[88px_1fr] border border-[#082b52]/15 bg-white no-underline outline-none transition-[border-color,box-shadow] duration-300 hover:border-gold hover:shadow-[0_26px_44px_-32px_rgba(4,20,42,.55)] focus-visible:border-gold"
                    >
                      <span className="grid content-center justify-items-center bg-[#04142a] px-3 py-6 text-white">
                        <span className="font-jost text-[40px] leading-none">{e.day}</span>
                        <span className="mt-2 text-[11px] font-semibold tracking-[.2em] text-gold uppercase">{e.mon}</span>
                      </span>
                      <span className="flex flex-col justify-between gap-5 p-6">
                        <span>
                          <span className="block text-[11px] font-semibold tracking-[.16em] text-gold uppercase">Event</span>
                          <span className="mt-3 block font-jost text-[clamp(19px,1.5vw,23px)] leading-[1.25] text-[#04142a] [text-wrap:initial]">{e.title}</span>
                        </span>
                        <span className="inline-flex items-center gap-3 text-[.8125rem] font-medium tracking-[.08em] text-[#082b52] uppercase">
                          Details <Arrow />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section aria-labelledby="all-title" className="px-4 pt-16 pb-16 min-[768px]:px-[124px] min-[768px]:pt-[96px] min-[768px]:pb-[110px]">
          <div className="mx-auto w-full max-w-[1680px]">
            <p className={ui.eyebrow}>The archive</p>
            <h2 id="all-title" className={`${ui.title} mt-3 mb-10 text-[#082b52]`}>
              All stories
            </h2>
            <NewsHub items={cards} spotlightId={spotlight?.id ?? ""} />
          </div>
        </section>
    </>
  );
}
