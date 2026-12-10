import { storyBlocks } from "@/components/StoryBody";

/**
 * A story written in the dashboard's editor is kept as a document: a tree of paragraphs, headings, quotes, lists and
 * pictures. It is never kept as ready-made HTML, so nothing in it can run on the site; the page draws each part itself.
 * Stories written before the editor are plain text (see StoryBody) and are still read that way.
 */
export type Mark = { type: "bold" | "italic" | "underline" | "strike" | "link"; attrs?: { href?: string } };
export type DocNode = {
  type: string;
  attrs?: Record<string, string | number | null>;
  content?: DocNode[];
  marks?: Mark[];
  text?: string;
};

export const isRich = (body: string) => body.trimStart().startsWith("{");

const IMAGE_SRC = /^(https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/|\/uploads\/|\/assets\/)[^\s"'<>]+$/;
const safeHref = (h: unknown) => (typeof h === "string" && /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(h.trim()) ? h.trim().slice(0, 500) : "");
const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

const BLOCKS = new Set(["paragraph", "heading", "blockquote", "bulletList", "orderedList", "listItem", "horizontalRule", "hardBreak", "image", "text"]);

function clean(node: unknown, depth = 0): DocNode | null {
  if (!node || typeof node !== "object" || depth > 12) return null;
  const n = node as DocNode;
  if (typeof n.type !== "string" || !BLOCKS.has(n.type)) return null;
  const out: DocNode = { type: n.type };
  if (n.type === "text") {
    const t = typeof n.text === "string" ? n.text.slice(0, 20000) : "";
    if (!t) return null;
    out.text = t;
    const marks: Mark[] = [];
    for (const m of n.marks ?? []) {
      if (m?.type === "bold" || m?.type === "italic" || m?.type === "underline" || m?.type === "strike") marks.push({ type: m.type });
      else if (m?.type === "link") {
        const href = safeHref(m.attrs?.href);
        if (href) marks.push({ type: "link", attrs: { href } });
      }
    }
    if (marks.length) out.marks = marks;
    return out;
  }
  if (n.type === "heading") out.attrs = { level: Number(n.attrs?.level) === 3 ? 3 : 2 };
  if (n.type === "image") {
    const src = typeof n.attrs?.src === "string" ? n.attrs.src.trim() : "";
    if (!IMAGE_SRC.test(src)) return null;
    const width = ["25", "33", "50", "75", "100"].includes(String(n.attrs?.width)) ? String(n.attrs?.width) : "100";
    const align = ["left", "center", "right"].includes(String(n.attrs?.align)) ? String(n.attrs?.align) : "center";
    out.attrs = { src, alt: str(n.attrs?.alt, 300), title: str(n.attrs?.title, 300), width, align };
    return out;
  }
  if (n.type === "horizontalRule" || n.type === "hardBreak") return out;
  const kids = (n.content ?? []).map((c) => clean(c, depth + 1)).filter((c): c is DocNode => Boolean(c));
  if (kids.length) out.content = kids;
  return out;
}

/** The text of the editor, cleaned: only the parts the site draws are kept. Returns "" when it holds no story. */
export function cleanStory(raw: string): string {
  try {
    const parsed = JSON.parse(raw) as DocNode;
    if (parsed?.type !== "doc") return "";
    const kids = (parsed.content ?? []).map((c) => clean(c, 1)).filter((c): c is DocNode => Boolean(c));
    // a document with only empty paragraphs holds no story
    const hasWords = JSON.stringify(kids).includes('"type":"text"') || JSON.stringify(kids).includes('"type":"image"');
    return kids.length && hasWords ? JSON.stringify({ type: "doc", content: kids }) : "";
  } catch {
    return "";
  }
}

/** Parses a stored story; null when it is not one. */
export function parseStory(body: string): DocNode | null {
  try {
    const d = JSON.parse(body) as DocNode;
    return d?.type === "doc" ? d : null;
  } catch {
    return null;
  }
}

/** The words of a story, for the reading time, whichever way it was written. */
export function storyWords(body: string): number {
  if (!isRich(body)) return body.split(/\s+/).filter(Boolean).length;
  const doc = parseStory(body);
  if (!doc) return 0;
  let n = 0;
  const walk = (x: DocNode) => {
    if (x.type === "text" && x.text) n += x.text.split(/\s+/).filter(Boolean).length;
    x.content?.forEach(walk);
  };
  walk(doc);
  return n;
}

/** An old plain-text story as a document, so the editor can open it. */
export function legacyToDoc(body: string): DocNode {
  const text = (s: string): DocNode[] => (s ? [{ type: "text", text: s }] : []);
  const content: DocNode[] = storyBlocks(body).map((b): DocNode => {
    if (b.kind === "h") return { type: "heading", attrs: { level: 2 }, content: text(b.lines[0]) };
    if (b.kind === "quote") return { type: "blockquote", content: [{ type: "paragraph", content: text(b.lines[0]) }] };
    if (b.kind === "list") return { type: "bulletList", content: b.lines.map((l) => ({ type: "listItem", content: [{ type: "paragraph", content: text(l) }] })) };
    return { type: "paragraph", content: text(b.lines[0]) };
  });
  return { type: "doc", content: content.length ? content : [{ type: "paragraph" }] };
}
