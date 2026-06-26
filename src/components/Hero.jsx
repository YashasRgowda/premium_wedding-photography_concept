"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EXPO } from "@/lib/anim";
import { MagneticButton } from "@/components/Shared";
import { hero } from "@/data/content";

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  const reduce = useReducedMotion();

  const line = {
    hidden: { y: "115%" },
    show: (i) => ({ y: 0, transition: { duration: 1.2, ease: EXPO, delay: 0.4 + i * 0.12 } }),
  };

  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden pb-[clamp(54px,9vh,100px)]">
      {/* media */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url("${hero.photo}")` }}
          initial={reduce ? false : { scale: 1.09, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.9, ease: EXPO }}
        />
        {hero.videoSrc && (
          <video
            className="absolute inset-0 z-[1] h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={hero.photo}
          >
            <source src={hero.videoSrc} type="video/mp4" />
          </video>
        )}
      </div>

      {/* veil for legibility */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{ background: "linear-gradient(to top,rgba(8,8,8,0.82),rgba(8,8,8,0.12) 52%,rgba(8,8,8,0.5))" }}
      />

      {/* content */}
      <div className="wrap pad relative z-[3] w-full">
        <motion.div
          className="mb-6 inline-flex items-center gap-[9px] text-[11.5px] uppercase tracking-[0.2em] text-pearl"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EXPO, delay: 0.5 }}
        >
          <motion.i
            className="h-[7px] w-[7px] rounded-full bg-pearl"
            animate={reduce ? {} : { boxShadow: ["0 0 0 0 rgba(243,240,234,.5)", "0 0 0 9px rgba(243,240,234,0)"] }}
            transition={{ duration: 2.6, ease: EXPO, repeat: Infinity }}
          />
          {hero.availability}
        </motion.div>

        <h1 className="t-hero font-serif font-light text-pearl">
          <span className="block overflow-hidden pb-[0.04em]">
            <motion.span className="block" variants={line} custom={0} initial="hidden" animate="show">
              {hero.lineOne}
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.04em]">
            <motion.span className="block italic font-normal" variants={line} custom={1} initial="hidden" animate="show">
              {hero.lineTwo}
            </motion.span>
          </span>
        </h1>

        <motion.div
          className="mt-9 flex flex-wrap items-center gap-[26px]"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: EXPO, delay: 0.9 }}
        >
          <MagneticButton onClick={() => scrollTo("booking")}>
            <span>Check your date →</span>
          </MagneticButton>
          <button
            onClick={() => scrollTo("work")}
            className="inline-flex items-center gap-[10px] text-[12px] uppercase tracking-[0.12em] text-pearl transition-opacity hover:opacity-60"
          >
            Love stories ↓
          </button>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        className="absolute bottom-[30px] right-[var(--pad)] z-[4] hidden items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-pearl md:flex"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EXPO, delay: 1.1 }}
      >
        Scroll
        <span className="relative block h-px w-[32px] overflow-hidden" style={{ background: "rgba(243,240,234,0.5)" }}>
          <motion.span
            className="absolute inset-0 bg-pearl"
            animate={{ x: ["-100%", "0%", "100%"] }}
            transition={{ duration: 2, ease: EXPO, repeat: Infinity }}
          />
        </span>
      </motion.div>
    </section>
  );
}
