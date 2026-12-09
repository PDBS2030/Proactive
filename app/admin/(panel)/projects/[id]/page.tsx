import { UploadField } from "../../../UploadField";
import Link from "next/link";
import { notFound } from "next/navigation";
import { saveProject } from "../../../actions";
import { Field, ghost, input, Notice, Page, primary } from "../../../ui";
import { getProjects } from "@/lib/db";
import { mediaReady } from "@/lib/media";

const SECTORS = ["Residential", "Loft & industrial conversions", "Landmark & brownstone", "Commercial"];
const REGIONS = ["Maryland", "DC"];
const SERVICES = ["Architecture & Design", "Design-Build", "Construction Management"];

export default async function ProjectForm({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const { id } = await params;
  const { error } = await searchParams;
  const isNew = id === "new";
  const direct = mediaReady();
  const p = isNew ? undefined : (await getProjects()).find((x) => x.id === id);
  if (!isNew && !p) notFound();

  return (
    <Page title={isNew ? "Add a project" : "Edit project"} lead="Fill in the property and add its photographs.">
      {error && <Notice tone="bad">A title and a city are needed.</Notice>}
      <form action={saveProject} className="grid gap-5 border border-[#082b52]/15 bg-white p-6 min-[700px]:grid-cols-2 min-[700px]:p-8">
        <input type="hidden" name="id" value={p?.id ?? ""} />
        <input type="hidden" name="imagePath" value={p?.image ?? ""} />
        <input type="hidden" name="heroPath" value={p?.hero ?? ""} />

        <Field id="title" name="Title" className="min-[700px]:col-span-2">
          <input id="title" name="title" required defaultValue={p?.title} className={input} />
        </Field>
        <Field id="city" name="City">
          <input id="city" name="city" required defaultValue={p?.city} className={input} />
        </Field>
        <Field id="region" name="State or district">
          <select id="region" name="region" defaultValue={p?.region ?? REGIONS[0]} className={input}>
            {REGIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
        <Field id="sector" name="Project type">
          <select id="sector" name="sector" defaultValue={p?.sector ?? SECTORS[0]} className={input}>
            {SECTORS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
        <Field id="service" name="Service">
          <select id="service" name="service" defaultValue={p?.service ?? SERVICES[0]} className={input}>
            {SERVICES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
        <Field id="scope" name="Short description" className="min-[700px]:col-span-2">
          <input id="scope" name="scope" placeholder="e.g. New residence, designed and built" defaultValue={p?.scope} className={input} />
        </Field>

        <Field id="image" name="Card photograph">
          {p?.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.image} alt="" className="mt-2 h-28 w-44 bg-[#e6ebf2] object-cover" />
          )}
          <UploadField id="image" name="image" accept="image/jpeg,image/png,image/webp" direct={direct} maxMb={8} />
          <span className="mt-1 block text-[13px] text-[#082b52]/60">Leave empty to keep the current one.</span>
        </Field>
        <Field id="hero" name="Large photograph for the project's own page (optional)">
          {p?.hero && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.hero} alt="" className="mt-2 h-28 w-44 bg-[#e6ebf2] object-cover" />
          )}
          <UploadField id="hero" name="hero" accept="image/jpeg,image/png,image/webp" direct={direct} maxMb={8} />
        </Field>

        <div className="flex flex-wrap gap-3 min-[700px]:col-span-2">
          <button type="submit" className={primary}>
            Save project
          </button>
          <Link href="/admin/projects" className={ghost}>
            Cancel
          </Link>
        </div>
      </form>
    </Page>
  );
}
