"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EXPO } from "@/lib/anim";
import { brand } from "@/data/content";

export default function Intro() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setDone(true);
      return;
    }
    const t = setTimeout(() => setDone(true), 1700);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center gap-5 bg-noir"
          initial={{ y: 0 }}
          exit={{ y: "-101%" }}
          transition={{ duration: 1, ease: EXPO }}
        >
          <div className="overflow-hidden">
            <motion.div
              className="font-serif text-pearl"
              style={{ fontSize: "clamp(40px,8vw,84px)", letterSpacing: "0.18em", paddingLeft: "0.18em", lineHeight: 1 }}
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: EXPO, delay: 0.15 }}
            >
              {brand.name}
            </motion.div>
          </div>
          <div className="relative h-px w-[min(200px,46vw)] overflow-hidden bg-lined">
            <motion.i
              className="absolute inset-0 origin-left bg-pearl"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, ease: "linear" }}
            />
          </div>
          <div className="text-[11px] uppercase tracking-[0.32em] text-dim">
            {brand.tagline}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
