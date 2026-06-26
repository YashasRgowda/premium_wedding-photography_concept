"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPO } from "@/lib/anim";
import { brand } from "@/data/content";

const LINKS = [
  { href: "#work", label: "Stories" },
  { href: "#exp", label: "Experience" },
  { href: "#invest", label: "Investment" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("lock", open);
    document.body.classList.toggle("lock", open);
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-[60] flex items-center justify-between pad transition-all duration-500"
      style={{
        paddingTop: solid ? 14 : 22,
        paddingBottom: solid ? 14 : 22,
        background: solid ? "rgba(10,10,10,0.72)" : "transparent",
        backdropFilter: solid ? "blur(16px)" : "none",
        WebkitBackdropFilter: solid ? "blur(16px)" : "none",
        borderBottom: `1px solid ${solid ? "var(--color-lined)" : "transparent"}`,
      }}
    >
      <a
        href="#top"
        className="font-serif text-pearl"
        style={{ fontSize: "clamp(22px,2vw,30px)", letterSpacing: "0.2em", paddingLeft: "0.2em" }}
      >
        {brand.name}
      </a>

      {/* desktop links */}
      <div className="hidden items-center gap-[clamp(22px,2.6vw,44px)] md:flex">
        <nav className="flex items-center gap-[clamp(20px,2.4vw,36px)]">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative py-[5px] text-[12px] uppercase tracking-[0.13em] text-dim transition-colors hover:text-pearl"
            >
              {l.label}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-pearl transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <a
          href="#booking"
          className="rounded-full border border-lined px-[22px] py-3 text-[12px] uppercase tracking-[0.12em] text-pearl transition-colors hover:border-pearl hover:bg-pearl hover:text-noir"
        >
          Book your date
        </a>
      </div>

      {/* burger */}
      <button
        className="flex flex-col gap-[6px] p-1.5 md:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="h-[1.5px] w-[26px] bg-pearl transition-all duration-300" style={{ transform: open ? "translateY(7.5px) rotate(45deg)" : "none" }} />
        <span className="h-[1.5px] w-[26px] bg-pearl transition-all duration-300" style={{ opacity: open ? 0 : 1 }} />
        <span className="h-[1.5px] w-[26px] bg-pearl transition-all duration-300" style={{ transform: open ? "translateY(-7.5px) rotate(-45deg)" : "none" }} />
      </button>

      {/* mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[55] flex flex-col items-center justify-center gap-8 md:hidden"
            style={{ background: "rgba(10,10,10,0.98)", backdropFilter: "blur(12px)" }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EXPO }}
          >
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-serif text-[26px] text-pearl">
                {l.label}
              </a>
            ))}
            <a href="#booking" onClick={() => setOpen(false)} className="rounded-full border border-pearl px-8 py-3.5 text-[14px] uppercase tracking-[0.12em] text-pearl">
              Book your date
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
