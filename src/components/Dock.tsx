"use client";

import { useEffect, useState } from "react";

const items = [
  { id: "home", label: "Home", d: "M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z" },
  { id: "about", label: "About", d: "M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-7 9c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5" },
  { id: "work", label: "Work", d: "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z" },
  { id: "contact", label: "Contact", d: "M3 6h18v12H3zm0 1 9 7 9-7" },
];

const button = "flex size-11 items-center justify-center rounded-xl transition-colors md:size-12";
const icon = (d: string) => (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export default function Dock() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      const passed = items.filter((i) => (document.getElementById(i.id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight / 2);
      setActive(atEnd ? "contact" : (passed.at(-1)?.id ?? "home"));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav aria-label="Main" className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-3xl border border-line bg-white/90 p-2 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur md:bottom-20">
      <div className="flex items-center gap-1">
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} aria-label={i.label} title={i.label} aria-current={active === i.id ? "location" : undefined}
            className={`${button} ${active === i.id ? "bg-ink text-white" : "text-soft hover:bg-wash"}`}>
            {icon(i.d)}
          </a>
        ))}
        <span className="mx-1 h-6 w-px bg-line" aria-hidden="true" />
        <a href="https://preciouswrites.vercel.app" target="_blank" rel="noopener noreferrer" aria-label="Writing" title="Writing" className={`${button} text-soft hover:bg-wash`}>
          {icon("M6 3h9l4 4v14H6zM9 12h7M9 16h7")}
        </a>
      </div>
      <a href="mailto:segunolonade03@gmail.com?subject=A%20note%20for%20Precious" className="mt-2 flex min-h-11 items-center justify-between rounded-xl bg-wash px-4 text-sm font-medium hover:bg-line">
        Leave a note <span aria-hidden="true">↗</span>
      </a>
    </nav>
  );
}
