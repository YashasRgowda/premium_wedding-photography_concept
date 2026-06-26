"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { fadeUp, viewportOnce, EXPO } from "@/lib/anim";

/* ---------- Reveal: scroll-triggered fade-up wrapper ---------- */
export function Reveal({ children, className, delay = 0, as = "div" }) {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ duration: 1, ease: EXPO, delay }}
    >
      {children}
    </M>
  );
}

/* ---------- DevImage: photo "develops" grey → colour on scroll ---------- */
export function DevImage({ src, alt = "", className = "", rounded = true, priority = false }) {
  const reduce = useReducedMotion();
  return (
    <div
      className={`relative overflow-hidden ${rounded ? "rounded-[5px]" : ""} ${className}`}
      style={{ background: "linear-gradient(150deg,#2a2a2a,#121212)" }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className="absolute inset-0 h-full w-full object-cover"
        initial={
          reduce
            ? false
            : { filter: "grayscale(1) brightness(0.72) contrast(1.05)", scale: 1.07 }
        }
        whileInView={{ filter: "grayscale(0) brightness(1) contrast(1)", scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.5, ease: EXPO }}
      />
    </div>
  );
}

/* ---------- MagneticButton ---------- */
export function MagneticButton({ children, strength = 0.25, className = "btn", ...rest }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 15 });
  const sy = useSpring(y, { stiffness: 160, damping: 15 });
  const ref = useRef(null);

  function onMove(e) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={className}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

/* ---------- Marquee (CSS-driven, smooth) ---------- */
export function Marquee({ items, className = "" }) {
  const loop = [...items, ...items];
  return (
    <div className={`marquee marquee-mask flex overflow-hidden whitespace-nowrap ${className}`}>
      <div className="marquee-track" aria-hidden="true">
        {loop.map((it, i) => (
          <span key={i} className="flex items-center">
            <span className="font-serif text-pearl/60 px-[0.9em] text-[clamp(18px,2.2vw,30px)]">
              {it}
            </span>
            <i className="mx-[0.2em] inline-block h-[5px] w-[5px] rounded-full bg-dim" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Grain overlay ---------- */
export function Grain() {
  return (
    <svg className="grain">
      <filter id="grain-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain-noise)" />
    </svg>
  );
}
