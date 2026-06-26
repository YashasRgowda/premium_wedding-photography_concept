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

// Per-card rhythm: height (vh), aspect ratio, vertical offset (%) → editorial scatter.
const LAYOUT = [
  { h: 70, ar: "4/5", y: 0 },
  { h: 54, ar: "3/2", y: 10 },
  { h: 62, ar: "1/1", y: -4 },
  { h: 50, ar: "3/2", y: 8 },
  { h: 68, ar: "3/4", y: -2 },
  { h: 56, ar: "4/5", y: 7 },
  { h: 52, ar: "16/10", y: 0 },
  { h: 72, ar: "3/4", y: -6 },
  { h: 58, ar: "16/10", y: 9 },
];

export default function Work() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [dims, setDims] = useState({ dist: 0, secH: 0 });
  const [active, setActive] = useState(null);

  // detect desktop (>=768px) on the client only
  useEffect(() => {
    const mq = window.matchMedia("(min-width:768px)");
    const apply = () => setIsDesktop(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // measure how far the track must travel horizontally
  useEffect(() => {
    if (!isDesktop) {
      setDims({ dist: 0, secH: 0 });
      return;
    }
    const measure = () => {
      const t = trackRef.current;
      if (!t) return;
      const dist = Math.max(0, t.scrollWidth - window.innerWidth);
      setDims({ dist, secH: dist + window.innerHeight });
    };
    measure();
    const t1 = setTimeout(measure, 300);
    const t2 = setTimeout(measure, 1200);
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isDesktop]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const xRaw = useTransform(scrollYProgress, [0, 1], [0, -dims.dist]);
  const x = useSpring(xRaw, { stiffness: 120, damping: 30, mass: 0.4 });
  const imgDrift = useTransform(x, (v) => v * -0.06); // counter-parallax

  // lightbox lock + esc
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.documentElement.classList.toggle("lock", !!active);
    document.body.classList.toggle("lock", !!active);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const pinned = isDesktop && dims.dist > 0;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative"
      style={pinned ? { height: `${dims.secH}px` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-[clamp(40px,6vw,90px)]"}>
        {/* heading */}
        <div className="pad wrap mb-[clamp(24px,3vw,44px)] flex flex-wrap items-end justify-between gap-4">
          <h2 className="t-h2 font-serif font-light">
            Love <em className="italic">stories</em>
          </h2>
          <div className="eyebrow nr">
            {isDesktop ? "Scroll to explore →" : "Swipe to explore →"}
          </div>
        </div>

        {/* track */}
        <motion.div
          ref={trackRef}
          style={pinned ? { x } : undefined}
          className={
            pinned
              ? "flex items-center gap-[clamp(18px,2vw,42px)] pl-[var(--pad)] pr-[22vw] will-change-transform"
              : "flex items-center gap-4 overflow-x-auto snap-x snap-mandatory px-[var(--pad)] pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          }
        >
          {stories.map((s, i) => {
            const L = LAYOUT[i % LAYOUT.length];
            return (
              <button
                key={s.names}
                onClick={() => setActive(s)}
                className="group relative shrink-0 cursor-pointer snap-center overflow-hidden rounded-[5px] text-left"
                style={{
                  height: isDesktop ? `${L.h}vh` : "60vh",
                  aspectRatio: L.ar,
                  transform: isDesktop ? `translateY(${L.y}%)` : "none",
                }}
              >
                {/* parallax layer */}
                <motion.div className="absolute inset-0" style={pinned ? { x: imgDrift } : undefined}>
                  <div className="absolute inset-[-7%]">
                    <motion.img
                      src={s.img}
                      alt={s.names}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      initial={{ filter: "grayscale(1) brightness(0.7) contrast(1.05)" }}
                      whileInView={{ filter: "grayscale(0) brightness(1) contrast(1)" }}
                      viewport={{ once: true, margin: "0px 200px 0px 200px" }}
                      transition={{ duration: 1.4, ease: EXPO }}
                    />
                  </div>
                </motion.div>

                {/* gradient + caption */}
                <span
                  className="pointer-events-none absolute inset-0 z-[1]"
                  style={{ background: "linear-gradient(to top,rgba(8,8,8,0.78),transparent 55%)" }}
                />
                <span className="absolute left-6 top-5 z-[2] font-serif text-[14px] italic text-pearl/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute inset-x-6 bottom-6 z-[2] block">
                  <span className="block font-serif text-[clamp(22px,2.3vw,40px)] leading-[1.04] text-pearl">{s.names}</span>
                  <span className="mt-2 block text-[10px] uppercase tracking-[0.2em] text-pearl/80">{s.place}</span>
                  <span className="mt-3 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-pearl opacity-0 transition-all duration-500 group-hover:opacity-100">
                    View story ↗
                  </span>
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* progress bar (desktop) */}
        {pinned && (
          <div className="pad wrap mt-[clamp(20px,3vw,40px)]">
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EXPO }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="h-[86vh] w-[min(1100px,92vw)] rounded-[4px] bg-contain bg-center bg-no-repeat"
              style={{ backgroundImage: `url("${active.img.replace(/w=\d+/, "w=2000")}")` }}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.6, ease: EXPO }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setActive(null)}
              aria-label="Close"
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