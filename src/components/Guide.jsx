"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPO, withEmphasis } from "@/lib/anim";
import { Reveal } from "@/components/Shared";
import { guide } from "@/data/content";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function Guide() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState(false);
  const [sent, setSent] = useState(false);

  function submit() {
    if (!EMAIL.test(email.trim())) {
      setErr(true);
      return;
    }
    setErr(false);
    setSent(true);
    setEmail("");
    // === LEAD CAPTURE: POST { email } to your email tool / CRM here ===
    // fetch("/api/lead", { method: "POST", body: JSON.stringify({ email }) });
  }

  return (
    <section id="guide" className="bg-pearl2 py-[clamp(80px,11vw,150px)] text-ink">
      <div className="pad mx-auto max-w-[1040px] text-center">
        <div className="eyebrow nr mb-6 justify-center text-diml">Free guide</div>
        <Reveal as="h2" className="t-h2 font-serif font-light">
          {withEmphasis(guide.heading)}
        </Reveal>
        <p className="mx-auto mt-5 max-w-[48ch] text-[15.5px] font-light leading-[1.7] text-diml">{guide.body}</p>

        <div className="mx-auto mt-[34px] flex max-w-[520px] flex-wrap justify-center gap-[10px]">
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (err) setErr(false);
            }}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Your email address"
            aria-label="Your email address"
            className="min-w-[240px] flex-1 rounded-full border bg-white px-[22px] py-4 text-[15px] text-ink transition-colors focus:outline-none"
            style={{ borderColor: err ? "#c97a6a" : "var(--color-linel)" }}
          />
          <button className="btn btn-ink" onClick={submit}>
            <span>Send me the guide</span>
          </button>
        </div>

        <AnimatePresence>
          {sent && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EXPO }}
              className="mt-6 font-serif italic text-[20px] text-ink"
            >
              Check your inbox — your guide is on the way. ✦
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
