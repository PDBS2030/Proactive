import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AboutCta } from "@/components/AboutCta";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ui } from "@/components/PageIntro";
import { ShareStory } from "@/components/ShareStory";
import { StoryBody } from "@/components/StoryBody";
import { StoryDoc } from "@/components/StoryDoc";
import { getNews, type NewsItem } from "@/lib/db";
import { FALLBACK_IMAGE, longDate, newsPath, newsSlug } from "@/lib/news";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { isRich, parseStory, storyWords } from "@/lib/story";

export async function generateStaticParams() {
  return (await getNews()).map((n) => ({ slug: newsSlug(n) }));
}

/** The story is found by the id at the end of its address, so an old link still works after the title is edited. */
async function find(slug: string) {
  const items = await getNews();
  const id = slug.slice(slug.lastIndexOf("-") + 1);
  return { item: items.find((n) => n.id === id), items };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { item } = await find(slug);
  if (!item) return {};
  return pageMeta({
    title: item.title,
    description: item.summary || `${item.kind} from PDBS, ${longDate(item.date)}.`,
    path: newsPath(item),
    image: item.image || undefined,
  });
}

const rail = "text-[11px] leading-4 font-semibold tracking-[.16em] text-[#082b52]/60 uppercase";

function Arrow({ back }: { back?: boolean }) {
  return (
    <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={back ? "rotate-180" : undefined}>
      <path d="M1 5h14M11 1l4 4-4 4" />
    </svg>
  );
}

/** Newer or older story, as a block at the foot of the article. */
function Neighbour({ n, label, back }: { n: NewsItem; label: string; back?: boolean }) {
  return (
    <Link
      href={n.href || newsPath(n)}
      className={`group flex h-full flex-col justify-between gap-6 border border-[#082b52]/15 bg-white p-6 no-underline outline-none transition-[border-color,box-shadow] duration-300 hover:border-gold hover:shadow-[0_22px_38px_-28px_rgba(4,20,42,.55)] focus-visible:border-gold min-[768px]:p-8 ${back ? "" : "min-[640px]:text-right"}`}
    >
      <span className={`flex items-center gap-3 text-[11px] font-semibold tracking-[.16em] text-gold uppercase ${back ? "" : "min-[640px]:justify-end"}`}>
        {back && <Arrow back />}
        {label}
        {!back && <Arrow />}
      </span>
      <span>
        <span className="block text-xs leading-4 text-[#4a6690]">
          {n.kind} · {longDate(n.date)}
        </span>
        <span className="mt-3 block font-jost text-[clamp(19px,1.6vw,24px)] leading-[1.25] font-normal text-[#082b52] [text-wrap:initial]">{n.title}</span>
      </span>
    </Link>
  );
}

export default async function NewsStory({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { item, items } = await find(slug);
  if (!item) notFound();

  const at = items.findIndex((n) => n.id === item.id);
  const newer = at > 0 ? items[at - 1] : undefined;
  const older = at >= 0 && at < items.length - 1 ? items[at + 1] : undefined;
  const more = items.filter((n) => n.id !== item.id && n.id !== newer?.id && n.id !== older?.id).slice(0, 3);
  const external = /^https?:\/\//.test(item.href);
  const words = storyWords(item.body);
  const doc = isRich(item.body) ? parseStory(item.body) : null;
  const minutes = Math.max(1, Math.round(words / 200));
  const url = `${SITE_URL}${newsPath(item)}`;

  const ld = {
    "@context": "https://schema.org",
    "@type": item.kind === "Blog" ? "BlogPosting" : "NewsArticle",
    headline: item.title,
    description: item.summary || undefined,
    datePublished: item.date,
    image: item.image ? [item.image.startsWith("http") ? item.image : `${SITE_URL}${item.image}`] : undefined,
    mainEntityOfPage: url,
    author: item.author ? { "@type": "Person", name: item.author } : { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  return (
    <>
      <Header />
      <main id="main-content" className="offerings-vars relative bg-white text-[#082b52]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />

        <section aria-labelledby="story-title" className="relative isolate overflow-hidden bg-[#04142a] px-4 pt-[132px] pb-[80px] text-white min-[768px]:px-[124px] min-[768px]:pt-[150px] min-[768px]:pb-[110px]">
          <span aria-hidden="true" className="pointer-events-none absolute -top-40 -right-24 -z-10 size-[640px] rounded-full bg-[#2356e5]/20 blur-[130px]" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <div className="mx-auto grid w-full max-w-[1680px] items-center gap-12 min-[992px]:grid-cols-12 min-[992px]:gap-x-16">
            <div className="min-[992px]:col-span-6">
              <nav aria-label="Breadcrumb">
                <Link href="/news" className="inline-flex min-h-11 items-center gap-2 text-[14px] font-medium tracking-[.08em] text-white/70 uppercase no-underline outline-none transition-colors duration-200 hover:text-gold focus-visible:text-gold">
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M13 5H1M5 1 1 5l4 4" />
                  </svg>
                  News &amp; events
                </Link>
              </nav>
              <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs leading-4">
                <span className="font-semibold tracking-[.16em] text-gold uppercase">{item.kind}</span>
                <span aria-hidden="true" className="h-3 w-px bg-white/30" />
                <time dateTime={item.date} className="text-white/80">
                  {longDate(item.date)}
                </time>
                {item.author && (
                  <>
                    <span aria-hidden="true" className="h-3 w-px bg-white/30" />
                    <span className="text-white/80">By {item.author}</span>
                  </>
                )}
                {words > 0 && (
                  <>
                    <span aria-hidden="true" className="h-3 w-px bg-white/30" />
                    <span className="text-white/80">{minutes} min read</span>
                  </>
                )}
              </p>
              <h1 id="story-title" className="mt-6 font-jost text-[28px] leading-[1.12] font-medium tracking-normal uppercase [text-wrap:balance] min-[768px]:text-[36px] min-[1280px]:text-[44px]">
                {item.title}
              </h1>
              <span aria-hidden="true" className="mt-8 block h-0.5 w-14 bg-gold" />
              {item.summary && <p className={`mt-8 max-w-[48ch] ${ui.lead} text-white/85`}>{item.summary}</p>}
            </div>
            <figure className="relative aspect-[4/3] overflow-hidden bg-[#082b52] shadow-[0_40px_70px_-40px_rgba(0,0,0,.7)] min-[992px]:col-span-6">
              <Image src={item.image || FALLBACK_IMAGE} alt="" fill priority sizes="(max-width: 992px) 100vw, 50vw" quality={85} className="object-cover" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,.12)]" />
            </figure>
          </div>
        </section>

        <article aria-label="The story" className="bg-white px-4 py-16 min-[768px]:px-[124px] min-[768px]:py-[96px]">
          <div className="mx-auto grid w-full max-w-[1680px] gap-12 min-[992px]:grid-cols-12 min-[992px]:gap-x-16">
            <aside aria-label="About this story" className="min-[992px]:col-span-3">
              <div className="grid gap-6 border-t-2 border-gold pt-6 min-[992px]:sticky min-[992px]:top-[130px]">
                <dl className="grid gap-5 min-[560px]:grid-cols-3 min-[992px]:grid-cols-1">
                  <div>
                    <dt className={rail}>{item.kind === "Event" ? "Date of the event" : "Published"}</dt>
                    <dd className="mt-2 font-mulish text-[16px] leading-snug text-[#04142a]">{longDate(item.date)}</dd>
                  </div>
                  {item.author && (
                    <div>
                      <dt className={rail}>Author</dt>
                      <dd className="mt-2 font-mulish text-[16px] leading-snug text-[#04142a]">{item.author}</dd>
                    </div>
                  )}
                  <div>
                    <dt className={rail}>Category</dt>
                    <dd className="mt-2 font-mulish text-[16px] leading-snug text-[#04142a]">{item.kind === "Event" ? "Events" : item.kind}</dd>
                  </div>
                  {words > 0 && (
                    <div>
                      <dt className={rail}>Reading time</dt>
                      <dd className="mt-2 font-mulish text-[16px] leading-snug text-[#04142a]">{minutes} {minutes === 1 ? "minute" : "minutes"}</dd>
                    </div>
                  )}
                </dl>
                <div className="border-t border-[#082b52]/12 pt-6">
                  <p className={rail}>Share</p>
                  <div className="mt-3">
                    <ShareStory url={url} />
                  </div>
                </div>
              </div>
            </aside>

            <div className="min-[992px]:col-span-8 min-[992px]:col-start-5">
              {words > 0 ? (
                <div className="max-w-[68ch]">
                  {doc ? <StoryDoc doc={doc} /> : <StoryBody body={item.body} />}
                </div>
              ) : (
                <div className="max-w-[68ch]">
                  <p className="font-mulish text-[clamp(20px,1.7vw,24px)] leading-[1.6] text-[#04142a]">{item.summary || `${item.kind} from ${SITE_NAME}, ${longDate(item.date)}.`}</p>
                </div>
              )}

              {external && (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={`${ui.btn} mt-10 w-fit`}>
                  Read the full story
                </a>
              )}

              <div className="mt-14 max-w-[68ch] border-t border-[#082b52]/15 pt-8">
                <p className="font-jost text-[18px] leading-snug text-[#082b52]">{SITE_NAME}, Inc.</p>
                <p className="mt-2 font-mulish text-[15px] leading-[1.6] text-[#082b52]/75">Architecture, design-build and construction management from Baltimore, serving Maryland and Washington, D.C.</p>
                <Link href="/contact" className={`${ui.link} mt-4 inline-flex min-h-11 items-center text-[.8125rem] font-medium tracking-[.08em] text-[#082b52] uppercase`}>
                  Contact our team
                </Link>
              </div>

              {(newer || older) && (
                <nav aria-label="Other stories" className="mt-14 grid gap-4 min-[640px]:grid-cols-2">
                  {older ? <Neighbour n={older} label="Older" back /> : <span aria-hidden="true" className="hidden min-[640px]:block" />}
                  {newer && <Neighbour n={newer} label="Newer" />}
                </nav>
              )}
            </div>
          </div>
        </article>

        {more.length > 0 && (
          <section aria-labelledby="more-title" className="bg-[#f3f6fa] px-4 py-16 min-[768px]:px-[124px] min-[768px]:py-[100px]">
            <div className="mx-auto w-full max-w-[1680px]">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 id="more-title" className={`${ui.title} text-[#082b52]`}>
                  More from PDBS
                </h2>
                <Link href="/news" className={`${ui.link} inline-flex min-h-11 items-center text-[.8125rem] font-medium tracking-[.08em] text-[#082b52] uppercase`}>
                  All news &amp; events
                </Link>
              </div>
              <ul className="mt-10 grid gap-8 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-3">
                {more.map((n) => (
                  <li key={n.id}>
                    <Link href={n.href || newsPath(n)} className="group block h-full no-underline outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b7fe0]">
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#e6ebf2]">
                        <Image src={n.image || FALLBACK_IMAGE} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none" />
                      </div>
                      <p className="mt-5 flex flex-wrap items-center gap-x-3 text-xs leading-4">
                        <span className="font-semibold tracking-[.12em] text-gold uppercase">{n.kind}</span>
                        <time dateTime={n.date} className="text-[#4a6690]">
                          {longDate(n.date)}
                        </time>
                      </p>
                      <h3 className="mt-3 text-(length:--h5) leading-(--h5-lh) font-(--h5-weight) tracking-normal text-[#082b52] [text-wrap:initial]">{n.title}</h3>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <AboutCta heading="Have a project in mind?" />
      </main>
      <Footer />
    </>
  );
}
