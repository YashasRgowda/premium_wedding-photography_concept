"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { brand } from "@/data/content";

const LINKS = [
  { href: "#work", label: "Stories" },
  { href: "#exp", label: "Experience" },
  { href: "#invest", label: "Investment" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 768 && setMenuOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const showNavBg = scrolled && !menuOpen;

  return (
    <>
      {/* ─── FIXED NAV BAR ─── */}
      <header
        className="fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-6 py-5 transition-all duration-500 md:px-12"
        style={{
          background: showNavBg ? "rgba(10,10,10,0.75)" : "transparent",
          backdropFilter: showNavBg ? "blur(16px)" : "none",
          WebkitBackdropFilter: showNavBg ? "blur(16px)" : "none",
          borderBottom: showNavBg ? "1px solid rgba(243,240,234,0.16)" : "1px solid transparent",
        }}
      >
        <a
          href="#top"
          className="font-serif text-pearl"
          style={{ fontSize: "clamp(22px,2vw,30px)", letterSpacing: "0.2em", paddingLeft: "0.2em" }}
        >
          {brand.name}
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[12px] uppercase tracking-[0.13em] text-dim transition-colors hover:text-pearl"
            >
              {l.label}
            </a>
          ))}

          <a
            href="#booking"
            className="rounded-full border border-lined px-6 py-3 text-[12px] uppercase tracking-[0.12em] text-pearl transition-colors hover:border-pearl hover:bg-pearl hover:text-noir"
          >
            Book your date
          </a>
        </nav>

        {/* burger / close toggle */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="relative h-10 w-10 md:hidden"
        >
          <span
            className="absolute left-1/2 top-1/2 block h-[1.5px] w-7 -translate-x-1/2 bg-pearl transition-all duration-300"
            style={{ transform: menuOpen ? "translate(-50%, -50%) rotate(45deg)" : "translate(-50%, -10px)" }}
          />
          <span
            className="absolute left-1/2 top-1/2 block h-[1.5px] w-7 -translate-x-1/2 -translate-y-1/2 bg-pearl transition-all duration-300"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="absolute left-1/2 top-1/2 block h-[1.5px] w-7 -translate-x-1/2 bg-pearl transition-all duration-300"
            style={{ transform: menuOpen ? "translate(-50%, -50%) rotate(-45deg)" : "translate(-50%, 8px)" }}
          />
        </button>
      </header>

      {/* ─── MOBILE MENU PANEL ─── rendered outside header, lower z-index so burger sits above */}
      < AnimatePresence >
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-8 md:hidden"
            style={{ background: "#0A0A0A" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {LINKS.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-pearl"
                style={{ fontSize: "clamp(28px, 8vw, 40px)" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.06, duration: 0.4 }}
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="mt-4 rounded-full border border-pearl px-8 py-3.5 text-[13px] uppercase tracking-[0.14em] text-pearl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.4 }}
            >
              Book your date
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence >
    </>
  );
}