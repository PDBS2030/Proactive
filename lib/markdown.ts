import type { DocNode, Mark } from "@/lib/story";

/**
 * Writes a story as plain text and turns it into the editor's document. It understands: "## " and "### " headings, "> " for
 * a quotation, "- " and "1. " for lists, **bold**, *italic*, [a link](https://...), and a picture on a line of its own:
 *   {{img /assets/photo.jpg | 75 | center | The caption}}
 * Blocks are separated by a blank line.
 */
function inline(text: string): DocNode[] {
  const out: DocNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  const push = (t: string, marks?: Mark[]) => t && out.push(marks?.length ? { type: "text", text: t, marks } : { type: "text", text: t });
  for (const m of text.matchAll(re)) {
    push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) push(tok.slice(2, -2), [{ type: "bold" }]);
    else if (tok.startsWith("*")) push(tok.slice(1, -1), [{ type: "italic" }]);
    else {
      const [, label, href] = tok.match(/^\[([^\]]+)\]\(([^)]+)\)$/) ?? [];
      push(label, [{ type: "link", attrs: { href } }]);
    }
    last = (m.index ?? 0) + tok.length;
  }
  push(text.slice(last));
  return out;
}

const para = (text: string): DocNode => ({ type: "paragraph", content: inline(text) });

export function markdownToDoc(source: string): DocNode {
  const content: DocNode[] = [];
  for (const raw of source.trim().split(/\n{2,}/)) {
    const block = raw.trim();
    if (!block) continue;
    const lines = block.split("\n").map((l) => l.trim());
    const img = block.match(/^\{\{img\s+(.+)\}\}$/);
    if (img) {
      const [src, width = "100", align = "center", caption = ""] = img[1].split("|").map((s) => s.trim());
      content.push({ type: "image", attrs: { src, alt: caption, title: caption, width, align } });
    } else if (block.startsWith("### ")) content.push({ type: "heading", attrs: { level: 3 }, content: inline(block.slice(4)) });
    else if (block.startsWith("## ")) content.push({ type: "heading", attrs: { level: 2 }, content: inline(block.slice(3)) });
    else if (block.startsWith("> ")) content.push({ type: "blockquote", content: [para(lines.map((l) => l.replace(/^>\s?/, "")).join(" "))] });
    else if (lines.every((l) => l.startsWith("- "))) content.push({ type: "bulletList", content: lines.map((l) => ({ type: "listItem", content: [para(l.slice(2))] })) });
    else if (lines.every((l) => /^\d+\.\s/.test(l))) content.push({ type: "orderedList", content: lines.map((l) => ({ type: "listItem", content: [para(l.replace(/^\d+\.\s+/, ""))] })) });
    else content.push(para(lines.join(" ")));
  }
  return { type: "doc", content };
}
