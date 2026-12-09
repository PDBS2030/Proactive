import { FeaturedPicker } from "../../FeaturedPicker";
import { Notice, Page } from "../../ui";
import { FEATURE_TABS } from "@/lib/data";
import { CATEGORY_TAB, getProjects, readDb } from "@/lib/db";

export default async function FeaturedAdmin({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  const db = await readDb();
  const projects = (await getProjects()).map((p) => ({ id: p.id, title: p.title, city: p.city, image: p.image, sector: p.sector }));
  return (
    <Page eyebrow="Home page" title="Featured property">
      {saved && <Notice>Saved. The home page now shows these.</Notice>}
      <FeaturedPicker tabs={FEATURE_TABS.map((t) => ({ key: t.key, label: t.label, fallback: (() => { const d = projects.find((x) => x.id === t.projectId); return d ? `${d.title} – ${d.city}` : t.featured; })(), category: Object.entries(CATEGORY_TAB).find(([, k]) => k === t.key)?.[0] ?? "" }))} projects={projects} initial={db.featured} />
    </Page>
  );
}
