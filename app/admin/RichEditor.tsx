"use client";

import Image from "@tiptap/extension-image";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { upload } from "@vercel/blob/client";
import { useEffect, useRef, useState } from "react";
import { isRich, legacyToDoc, parseStory } from "@/lib/story";

/** A picture that can be made smaller and moved left, centre or right: the width and the side are kept with it. */
const Picture = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      width: { default: "100", parseHTML: (el) => el.getAttribute("data-width") ?? "100", renderHTML: (a) => ({ "data-width": a.width }) },
      align: { default: "center", parseHTML: (el) => el.getAttribute("data-align") ?? "center", renderHTML: (a) => ({ "data-align": a.align }) },
    };
  },
});

const SIZES = [
  ["25", "Small"],
  ["50", "Medium"],
  ["75", "Large"],
  ["100", "Full width"],
] as const;
const SIDES = [
  ["left", "Left"],
  ["center", "Centre"],
  ["right", "Right"],
] as const;

const tool =
  "inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center border border-transparent px-2.5 text-[13px] font-medium text-[#082b52] outline-none transition-colors duration-150 hover:bg-[#eef2f8] focus-visible:border-[#2356e5] disabled:cursor-not-allowed disabled:opacity-35";
const on = "!bg-[#04142a] !text-white";

/**
 * The editor for a story: a toolbar above the page. Headings, bold, italic, links, lists, quotations and pictures are all
 * placed where the cursor is. A picture is sent to the media store (on the host) or saved on this computer, then shown in
 * the text. What it produces is a document, kept in a hidden field so the form sends it with Save.
 */
export function RichEditor(props: { name: string; initial: string; direct: boolean }) {
  // the editor draws itself in the browser only: it makes random identifiers, which a page built ahead of time must not do
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) {
    return (
      <div className="mt-2 border border-[#082b52]/25 bg-white">
        <input type="hidden" name={props.name} value={props.initial} />
        <p className="px-5 py-4 text-[15px] text-[#082b52]/60">Loading the editor…</p>
      </div>
    );
  }
  return <Editing {...props} />;
}

function Editing({ name, initial, direct }: { name: string; initial: string; direct: boolean }) {
  const start = isRich(initial) ? (parseStory(initial) ?? undefined) : initial.trim() ? legacyToDoc(initial) : undefined;
  const [value, setValue] = useState(() => (start ? JSON.stringify(start) : ""));
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const file = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [StarterKit.configure({ heading: { levels: [2, 3] }, link: { openOnClick: false, autolink: true } }), Picture.configure({ allowBase64: false })],
    content: start ?? "",
    editorProps: {
      attributes: { class: "story-editor min-h-[380px] px-5 py-4 outline-none", "aria-label": "The story" },
    },
    onUpdate: ({ editor: e }) => setValue(e.isEmpty ? "" : JSON.stringify(e.getJSON())),
  });

  async function send(f: File): Promise<string> {
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) throw new Error("Choose a JPEG, PNG or WebP picture.");
    if (f.size > 8 * 1024 * 1024) throw new Error("That picture is over 8 MB.");
    if (direct) {
      const safe = f.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").slice(-60);
      const blob = await upload(`uploads/${safe}`, f, { access: "public", handleUploadUrl: "/admin/api/upload" });
      return blob.url;
    }
    const body = new FormData();
    body.set("file", f);
    const res = await fetch("/admin/api/image", { method: "POST", body });
    if (!res.ok) throw new Error("The picture could not be saved.");
    return ((await res.json()) as { url: string }).url;
  }

  async function addPicture(f: File | undefined) {
    if (!f || !editor) return;
    setError("");
    setBusy("Uploading the picture…");
    try {
      const src = await send(f);
      const caption = window.prompt("A caption for the picture (optional). Say what it shows; it is also read aloud for people who cannot see it.", "") ?? "";
      editor.chain().focus().insertContent({ type: "image", attrs: { src, alt: caption.trim(), title: caption.trim(), width: "75", align: "center" } }).run();
    } catch (e) {
      setError(e instanceof Error ? e.message : "The picture did not upload.");
    } finally {
      setBusy("");
      if (file.current) file.current.value = "";
    }
  }

  function link(e: Editor) {
    const current = (e.getAttributes("link").href as string | undefined) ?? "";
    const href = window.prompt("The address to link to (https://…). Leave it empty to remove the link.", current);
    if (href === null) return;
    if (!href.trim()) e.chain().focus().extendMarkRange("link").unsetLink().run();
    else e.chain().focus().extendMarkRange("link").setLink({ href: href.trim() }).run();
  }

  return (
    <div className="mt-2 border border-[#082b52]/25 bg-white focus-within:border-gold">
      <input type="hidden" name={name} value={value} />
      {editor && (
        <div role="toolbar" aria-label="Formatting" className="sticky top-0 z-10 flex flex-wrap items-center gap-0.5 border-b border-[#082b52]/15 bg-white/95 p-1.5 backdrop-blur">
          <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} aria-pressed={editor.isActive("heading", { level: 2 })} className={`${tool} ${editor.isActive("heading", { level: 2 }) ? on : ""}`} title="Heading">
            Heading
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} aria-pressed={editor.isActive("heading", { level: 3 })} className={`${tool} ${editor.isActive("heading", { level: 3 }) ? on : ""}`} title="Smaller heading">
            Subheading
          </button>
          <span aria-hidden="true" className="mx-1 h-5 w-px bg-[#082b52]/15" />
          <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} aria-pressed={editor.isActive("bold")} className={`${tool} font-bold ${editor.isActive("bold") ? on : ""}`} title="Bold (Ctrl+B)">
            B
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} aria-pressed={editor.isActive("italic")} className={`${tool} italic ${editor.isActive("italic") ? on : ""}`} title="Italic (Ctrl+I)">
            I
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()} aria-pressed={editor.isActive("underline")} className={`${tool} underline ${editor.isActive("underline") ? on : ""}`} title="Underline (Ctrl+U)">
            U
          </button>
          <button type="button" onClick={() => link(editor)} aria-pressed={editor.isActive("link")} className={`${tool} ${editor.isActive("link") ? on : ""}`} title="Link">
            Link
          </button>
          <span aria-hidden="true" className="mx-1 h-5 w-px bg-[#082b52]/15" />
          <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} aria-pressed={editor.isActive("bulletList")} className={`${tool} ${editor.isActive("bulletList") ? on : ""}`} title="Bulleted list">
            • List
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} aria-pressed={editor.isActive("orderedList")} className={`${tool} ${editor.isActive("orderedList") ? on : ""}`} title="Numbered list">
            1. List
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()} aria-pressed={editor.isActive("blockquote")} className={`${tool} ${editor.isActive("blockquote") ? on : ""}`} title="Quotation">
            Quote
          </button>
          <button type="button" onClick={() => editor.chain().focus().setHorizontalRule().run()} className={tool} title="A dividing line">
            Line
          </button>
          <span aria-hidden="true" className="mx-1 h-5 w-px bg-[#082b52]/15" />
          <button type="button" onClick={() => file.current?.click()} disabled={Boolean(busy)} className={`${tool} font-semibold`} title="Add a picture where the cursor is">
            Picture
          </button>
          <input ref={file} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" tabIndex={-1} aria-label="Choose a picture" onChange={(e) => addPicture(e.target.files?.[0])} />
          <span aria-hidden="true" className="mx-1 h-5 w-px bg-[#082b52]/15" />
          <button type="button" onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} className={tool} title="Undo (Ctrl+Z)">
            Undo
          </button>
          <button type="button" onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} className={tool} title="Redo (Ctrl+Y)">
            Redo
          </button>
        </div>
      )}
      {editor?.isActive("image") && (
        <div role="toolbar" aria-label="The picture" className="flex flex-wrap items-center gap-0.5 border-b border-[#2356e5]/30 bg-[#eef3ff] p-1.5">
          <span className="px-2 text-[12px] font-semibold tracking-[.1em] text-[#082b52]/70 uppercase">Picture</span>
          {SIZES.map(([w, label]) => (
            <button key={w} type="button" onClick={() => editor.chain().focus().updateAttributes("image", { width: w }).run()} aria-pressed={editor.getAttributes("image").width === w} className={`${tool} ${editor.getAttributes("image").width === w ? on : ""}`}>
              {label}
            </button>
          ))}
          <span aria-hidden="true" className="mx-1 h-5 w-px bg-[#082b52]/15" />
          {SIDES.map(([a, label]) => (
            <button key={a} type="button" onClick={() => editor.chain().focus().updateAttributes("image", { align: a }).run()} aria-pressed={editor.getAttributes("image").align === a} className={`${tool} ${editor.getAttributes("image").align === a ? on : ""}`}>
              {label}
            </button>
          ))}
          <span aria-hidden="true" className="mx-1 h-5 w-px bg-[#082b52]/15" />
          <button
            type="button"
            onClick={() => {
              const now = String(editor.getAttributes("image").title ?? "");
              const text = window.prompt("The caption for this picture", now);
              if (text !== null) editor.chain().focus().updateAttributes("image", { title: text.trim(), alt: text.trim() }).run();
            }}
            className={tool}
          >
            Caption
          </button>
          <button type="button" onClick={() => editor.chain().focus().deleteSelection().run()} className={`${tool} !text-[#a33a3a]`}>
            Remove
          </button>
        </div>
      )}
      <EditorContent editor={editor} />
      {(busy || error) && (
        <p role={error ? "alert" : "status"} className={`border-t border-[#082b52]/10 px-4 py-2 text-[13px] ${error ? "text-[#a33a3a]" : "text-[#082b52]/70"}`}>
          {error || busy}
        </p>
      )}
    </div>
  );
}
