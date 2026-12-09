import type { NewsItem } from "@/lib/db";

/** The address of a story's own page: its title in words, then its id, so the address stays valid if the title is edited. */
export const newsSlug = (n: Pick<NewsItem, "id" | "title">) =>
  `${n.title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)}-${n.id}`;

export const newsPath = (n: Pick<NewsItem, "id" | "title">) => `/news/${newsSlug(n)}`;

const fmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
export const longDate = (iso: string) => fmt.format(new Date(`${iso}T00:00:00Z`));

export const FALLBACK_IMAGE = "/assets/offerings-development.jpg";
