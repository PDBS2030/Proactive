"use client";

import { useRef, useState } from "react";

const icon = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const button =
  "inline-flex size-11 flex-none cursor-pointer items-center justify-center rounded-full border border-[#082b52]/25 bg-transparent text-[#082b52] no-underline outline-none transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:border-gold focus-visible:text-gold";

/** Share a story: Facebook and LinkedIn open their own share windows, and the third button copies the address. */
export function ShareStory({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const encoded = encodeURIComponent(url);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      /* the browser did not allow copying */
    }
  }

  return (
    <div>
      <div className="flex gap-2.5">
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" title="Share on LinkedIn" className={button}>
          <svg {...icon}>
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5c0-1.7 1-3 2.75-3S17.5 11.8 17.5 13.5V17" />
          </svg>
        </a>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encoded}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" title="Share on Facebook" className={button}>
          <svg {...icon}>
            <path d="M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V3h-2.5A3.5 3.5 0 0 0 11 6.5v2H8.5V11H11v10h3V11h2.5l.5-2.5H14Z" />
          </svg>
        </a>
        <button type="button" onClick={copy} aria-label="Copy the link" title="Copy the link" className={button}>
          <svg {...icon}>
            <path d="M10 14a4 4 0 0 0 5.7 0l3.3-3.3a4 4 0 0 0-5.7-5.7l-1 1" />
            <path d="M14 10a4 4 0 0 0-5.7 0L5 13.3A4 4 0 0 0 10.7 19l1-1" />
          </svg>
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-2 min-h-5 text-[13px] leading-5 text-gold">
        {copied ? "Link copied" : ""}
      </p>
    </div>
  );
}
