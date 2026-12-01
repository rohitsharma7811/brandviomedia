"use client";

import { useEffect, useState } from "react";

export default function MobileMenu({ links }: { links: [string, string][] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid h-10 w-10 place-items-center rounded-full border border-line"
      >
        <span className="relative block h-3 w-4">
          <span className={`absolute left-0 h-0.5 w-4 bg-white transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 h-0.5 w-4 bg-white transition ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
        </span>
      </button>

      {/* absolute, not fixed: the header's backdrop-blur makes it the containing block anyway */}
      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full h-[100svh] border-t border-line bg-ink px-6 py-10">
          <nav className="flex flex-col gap-6">
            {links.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="text-3xl font-medium tracking-tight">
                {label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
