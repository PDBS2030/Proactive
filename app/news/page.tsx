import type { Metadata } from "next";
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
  description: "News from PDBS and the events we host and attend: finished projects, new people and what is happening across Maryland and DC.",
  path: "/news",
});

export default async function NewsPage() {
  const cards: NewsCard[] = (await getNews()).map((n) => ({
    id: n.id,
    kind: n.kind,
    iso: n.date,
    date: longDate(n.date),
    title: n.title,
    summary: n.summary,
    image: n.image || FALLBACK_IMAGE,
    href: n.href || newsPath(n),
    external: /^https?:\/\//.test(n.href),
  }));

  return (
    <>
      <Header />
      <main id="main-content" className="offerings-vars relative bg-white text-[#082b52]">
        <section aria-labelledby="news-title" className="relative isolate overflow-hidden bg-[#04142a] px-4 pt-[132px] pb-[80px] text-white min-[768px]:px-[124px] min-[768px]:pt-[150px] min-[768px]:pb-[100px]">
          <span aria-hidden="true" className="pointer-events-none absolute -top-40 -right-24 -z-10 size-[640px] rounded-full bg-[#2356e5]/20 blur-[130px]" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <div className="mx-auto w-full max-w-[1680px]">
            <h1 id="news-title" className={HERO_H1}>
              PDBS news &amp; events
            </h1>
            <span aria-hidden="true" className="mt-7 block h-0.5 w-14 bg-gold" />
            <p className={`mt-8 max-w-[52ch] ${ui.lead} text-white/85`}>Projects we have finished, people who have joined us, and the events we host and attend across Maryland and DC.</p>
          </div>
        </section>

        <section aria-label="All news and events" className="bg-white px-4 py-16 min-[768px]:px-[124px] min-[768px]:py-[100px]">
          <div className="mx-auto w-full max-w-[1680px]">
            <NewsHub items={cards} />
          </div>
        </section>

        <AboutCta heading="Have a project in mind?" />
      </main>
      <Footer />
    </>
  );
}
