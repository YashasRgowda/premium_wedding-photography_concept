"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { EXPO } from "@/lib/anim";
import { stories } from "@/data/content";

const LAYOUT = [
  { h: 72, ar: "4/5", y: 0 },
  { h: 55, ar: "3/2", y: 10 },
  { h: 63, ar: "1/1", y: -4 },
  { h: 51, ar: "3/2", y: 8 },
  { h: 70, ar: "3/4", y: -2 },
  { h: 57, ar: "4/5", y: 7 },
  { h: 53, ar: "16/10", y: 0 },
  { h: 74, ar: "3/4", y: -6 },
  { h: 59, ar: "16/10", y: 9 },
];

export default function Work() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [dist, setDist] = useState(0);
  const [secH, setSecH] = useState(0);
  const [active, setActive] = useState(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width:768px)");
    const apply = () => setIsDesktop(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!isDesktop) { setDist(0); setSecH(0); return; }
    const measure = () => {
      const t = trackRef.current;
      if (!t) return;
      const d = Math.max(0, t.scrollWidth - window.innerWidth);
      setDist(d);
      setSecH(d + window.innerHeight);
    };
    measure();
    const t1 = setTimeout(measure, 300);
    const t2 = setTimeout(measure, 1200);
    window.addEventListener("resize", measure);
    return () => { window.removeEventListener("resize", measure); clearTimeout(t1); clearTimeout(t2); };
  }, [isDesktop]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const xRaw = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const x = useSpring(xRaw, { stiffness: 120, damping: 30, mass: 0.4 });
  const drift = useTransform(x, v => v * -0.06);

  useEffect(() => {
    const onKey = e => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.documentElement.classList.toggle("lock", !!active);
    document.body.classList.toggle("lock", !!active);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const touchX = useRef(0);
  const onTouchStart = e => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = e => {
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) < 40) return;
    setCurrent(c => dx < 0 ? Math.min(c + 1, stories.length - 1) : Math.max(c - 1, 0));
  };

  const pinned = isDesktop && dist > 0;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative"
      style={pinned ? { height: `${secH}px` } : undefined}
    >
      <div className={pinned
        ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden"
        : "py-[clamp(40px,6vw,80px)]"
      }>

        {/* heading */}
        <div className="pad wrap mb-[clamp(20px,3vw,40px)] flex flex-wrap items-end justify-between gap-4">
          <h2 className="t-h2 font-serif font-light">
            Love <em className="italic">stories</em>
          </h2>
          <div className="eyebrow nr hidden md:flex">Scroll to explore →</div>
          <div className="eyebrow nr flex md:hidden">
            {current + 1} / {stories.length}
          </div>
        </div>

        {/* ── DESKTOP horizontal track ── */}
        {isDesktop && (
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex items-center gap-[clamp(16px,1.8vw,36px)] pl-[var(--pad)] pr-[22vw] will-change-transform"
          >
            {stories.map((s, i) => {
              const L = LAYOUT[i % LAYOUT.length];
              return (
                <button
                  key={s.names}
                  onClick={() => setActive(s)}
                  className="group relative shrink-0 cursor-pointer overflow-hidden rounded-[5px] text-left"
                  style={{ height: `${L.h}vh`, aspectRatio: L.ar, transform: `translateY(${L.y}%)` }}
                >
                  <motion.div className="absolute inset-0" style={{ x: drift }}>
                    <div className="absolute inset-[-7%]">
                      <motion.img
                        src={s.img} alt={s.names} loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                        initial={{ filter: "grayscale(1) brightness(0.7) contrast(1.05)" }}
                        whileInView={{ filter: "grayscale(0) brightness(1) contrast(1)" }}
                        viewport={{ once: true, margin: "0px 200px 0px 200px" }}
                        transition={{ duration: 1.4, ease: EXPO }}
                      />
                    </div>
                  </motion.div>
                  <span className="pointer-events-none absolute inset-0 z-[1]"
                    style={{ background: "linear-gradient(to top,rgba(8,8,8,.78),transparent 55%)" }} />
                  <span className="absolute left-5 top-4 z-[2] font-serif text-[13px] italic text-pearl/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute inset-x-5 bottom-5 z-[2]">
                    <span className="block font-serif text-[clamp(20px,2vw,36px)] leading-[1.04] text-pearl">{s.names}</span>
                    <span className="mt-1.5 block text-[10px] uppercase tracking-[0.2em] text-pearl/75">{s.place}</span>
                    <span className="mt-2.5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-pearl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      View story ↗
                    </span>
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}

        {/* ── MOBILE stacked card carousel ── */}
        {!isDesktop && (
          <div
            className="relative mx-auto w-full px-5"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="relative h-[64vw] min-h-[260px] max-h-[440px]">
              {stories.map((s, i) => {
                const offset = i - current;
                const visible = offset >= -1 && offset <= 2;
                if (!visible) return null;
                const isActive = offset === 0;
                const scale = isActive ? 1 : offset === 1 ? 0.92 : 0.84;
                const yOff = isActive ? 0 : offset === 1 ? 28 : 48;
                const opacity = isActive ? 1 : offset === 1 ? 0.7 : 0.4;
                const zIndex = isActive ? 20 : offset === 1 ? 10 : 5;
                const blur = isActive ? 0 : offset === 1 ? 1 : 2;
                return (
                  <motion.button
                    key={s.names}
                    className="absolute inset-x-0 top-0 h-full cursor-pointer overflow-hidden rounded-[8px] text-left shadow-2xl"
                    animate={{ scale, y: yOff, opacity, filter: `blur(${blur}px)` }}
                    transition={{ duration: 0.55, ease: EXPO }}
                    style={{ zIndex }}
                    onClick={() => isActive ? setActive(s) : setCurrent(i)}
                  >
                    <motion.img
                      src={s.img} alt={s.names} loading="lazy"
                      className="h-full w-full object-cover"
                      initial={{ filter: "grayscale(1) brightness(0.7)" }}
                      animate={isActive
                        ? { filter: "grayscale(0) brightness(1) contrast(1)" }
                        : { filter: "grayscale(0.6) brightness(0.75)" }
                      }
                      transition={{ duration: 1.2, ease: EXPO }}
                    />
                    <span className="pointer-events-none absolute inset-0"
                      style={{ background: "linear-gradient(to top,rgba(8,8,8,.82),transparent 52%)" }} />
                    {isActive && (
                      <span className="absolute inset-x-5 bottom-5 z-[2]">
                        <span className="block font-serif text-[clamp(22px,6vw,32px)] leading-[1.04] text-pearl">{s.names}</span>
                        <span className="mt-1.5 block text-[10px] uppercase tracking-[0.2em] text-pearl/80">{s.place}</span>
                        <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-pearl/30 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-pearl">
                          View story ↗
                        </span>
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* dot indicators */}
            <div className="mt-8 flex items-center justify-center gap-2">
              {stories.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} aria-label={`Go to story ${i + 1}`}>
                  <motion.span
                    className="block rounded-full bg-pearl"
                    animate={{ width: i === current ? 22 : 6, opacity: i === current ? 1 : 0.3 }}
                    transition={{ duration: 0.35, ease: EXPO }}
                    style={{ height: 6 }}
                  />
                </button>
              ))}
            </div>

            {/* arrows */}
            <div className="mt-6 flex justify-center gap-4">
              <button
                onClick={() => setCurrent(c => Math.max(c - 1, 0))}
                disabled={current === 0}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-lined text-pearl transition-colors enabled:hover:border-pearl disabled:opacity-20"
                aria-label="Previous"
              >←</button>
              <button
                onClick={() => setCurrent(c => Math.min(c + 1, stories.length - 1))}
                disabled={current === stories.length - 1}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-lined text-pearl transition-colors enabled:hover:border-pearl disabled:opacity-20"
                aria-label="Next"
              >→</button>
            </div>
          </div>
        )}

        {/* progress bar (desktop) */}
        {pinned && (
          <div className="pad wrap mt-[clamp(18px,2.5vw,36px)]">
            <div className="h-px w-full overflow-hidden bg-lined">
              <motion.div className="h-full w-full origin-left bg-pearl" style={{ scaleX: scrollYProgress }} />
            </div>
          </div>
        )}
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[160] flex items-center justify-center p-[5vw]"
            style={{ background: "rgba(8,8,8,0.96)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EXPO }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="h-[86vh] w-[min(1100px,92vw)] rounded-[4px] bg-contain bg-center bg-no-repeat"
              style={{ backgroundImage: `url("${active.img.replace(/w=\d+/, "w=2000")}")` }}
              initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.6, ease: EXPO }}
              onClick={e => e.stopPropagation()}
            />
            <button
              onClick={() => setActive(null)} aria-label="Close"
              className="fixed right-7 top-6 flex h-[46px] w-[46px] items-center justify-center rounded-full border border-lined transition-colors hover:border-pearl"
            >
              <span className="relative block h-[1.5px] w-4 rotate-45 bg-pearl" />
              <span className="absolute h-[1.5px] w-4 -rotate-45 bg-pearl" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}