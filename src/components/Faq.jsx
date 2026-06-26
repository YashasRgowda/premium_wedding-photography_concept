"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPO } from "@/lib/anim";
import { Reveal } from "@/components/Shared";
import { faqs } from "@/data/content";

export default function Faq() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="pad mx-auto max-w-[920px] py-[clamp(90px,12vw,160px)]">
      <div className="mb-[clamp(40px,5vw,64px)] text-center">
        <h2 className="t-h2 font-serif font-light">
          Good questions, <em className="italic">answered</em>
        </h2>
      </div>

      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={i} delay={i * 0.04}>
            <div className="border-b border-lined">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center gap-5 py-[26px] text-left text-[clamp(16px,1.5vw,20px)] text-pearl transition-opacity hover:opacity-60"
                aria-expanded={isOpen}
              >
                {f.q}
                <span className="relative ml-auto h-[15px] w-[15px] flex-none">
                  <span className="absolute left-0 top-[7px] h-[1.5px] w-[15px] bg-pearl" />
                  <motion.span
                    className="absolute left-[7px] top-0 h-[15px] w-[1.5px] bg-pearl"
                    animate={{ scaleY: isOpen ? 0 : 1 }}
                    transition={{ duration: 0.4, ease: EXPO }}
                  />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EXPO }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[62ch] pb-[26px] text-[15px] font-light leading-[1.75] text-dim">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        );
      })}
    </section>
  );
}
