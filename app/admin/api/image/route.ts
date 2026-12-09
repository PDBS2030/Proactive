import fs from "node:fs";
import path from "node:path";
import { isAdmin } from "@/lib/admin-auth";

/**
 * Saves a picture added inside a story while the dashboard runs on the developer's machine, under public/uploads. On the
 * host the picture goes straight to the media store instead (see /admin/api/upload), so this does nothing there.
 */
export async function POST(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "not_allowed" }, { status: 401 });
  if (process.env.VERCEL) return Response.json({ error: "use_media_store" }, { status: 400 });
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return Response.json({ error: "no_file" }, { status: 400 });
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 8 * 1024 * 1024) return Response.json({ error: "bad_file" }, { status: 400 });
  const dir = path.join(process.cwd(), "public", "uploads");
  fs.mkdirSync(dir, { recursive: true });
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const base = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "photo";
  const name = `${Date.now()}-${base}.${ext}`;
  fs.writeFileSync(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return Response.json({ url: `/uploads/${name}` });
}
