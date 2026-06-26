"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EXPO, fadeUp, stagger, viewportOnce, withEmphasis } from "@/lib/anim";
import { Reveal, DevImage, Marquee } from "@/components/Shared";
import {
  stats,
  filterLine,
  steps,
  collections,
  investment,
  about,
  review,
  press,
} from "@/data/content";

function selectCollection(id) {
  window.dispatchEvent(new CustomEvent("vera:collection", { detail: id }));
  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
}

/* ---------------- TRUST ---------------- */
export function Trust() {
  return (
    <div className="pad flex flex-wrap items-center justify-center gap-[clamp(20px,5vw,70px)] border-b border-lined py-[26px] text-center">
      {stats.map((s, i) => (
        <div key={i} className="flex items-center gap-[clamp(20px,5vw,70px)]">
          <div className="font-serif italic text-[clamp(15px,1.4vw,19px)] text-pearl">
            {s.text ? (
              s.text
            ) : s.before ? (
              <>
                {s.label} <b className="not-italic font-medium">{s.value}</b>
              </>
            ) : (
              <>
                <b className="not-italic font-medium">{s.value}</b> {s.label}
              </>
            )}
          </div>
          {i < stats.length - 1 && <span className="hidden h-[5px] w-[5px] rounded-full bg-dim sm:block" />}
        </div>
      ))}
    </div>
  );
}

/* ---------------- FILTER LINE ---------------- */
function tokenizeEmphasis(str) {
  let em = false;
  return str.split(" ").map((w) => {
    let t = w;
    let on = em;
    if (t.startsWith("*")) { on = true; em = true; t = t.slice(1); }
    if (t.endsWith("*")) { em = false; t = t.slice(0, -1); }
    return { text: t, em: on };
  });
}

export function FilterLine() {
  const tokens = tokenizeEmphasis(filterLine);
  return (
    <section className="pad wrap py-[clamp(72px,11vw,150px)] text-center">
      <div className="eyebrow nr mb-10 justify-center">Who we photograph for</div>
      <motion.p
        className="t-line mx-auto max-w-[24ch] font-serif font-light text-pearl"
        variants={stagger(0, 0.035)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
      >
        {tokens.map((tok, i) => (
          <motion.span key={i} variants={fadeUp} className={`inline-block ${tok.em ? "italic" : ""}`}>
            {tok.text}&nbsp;
          </motion.span>
        ))}
      </motion.p>
    </section>
  );
}

/* ---------------- EXPERIENCE ---------------- */
export function Experience() {
  return (
    <section id="exp" className="bg-pearl2 py-[clamp(96px,13vw,170px)] text-ink">
      <div className="wrap pad">
        <div className="mb-[clamp(40px,5vw,70px)] flex flex-wrap items-end justify-between gap-6">
          <Reveal as="h2" className="t-h2 max-w-[15ch] font-serif font-light">
            What it&apos;s like to <em className="italic">work with us</em>
          </Reveal>
          <div className="eyebrow nr text-diml">The experience</div>
        </div>
        <motion.div
          className="grid grid-cols-1 gap-[clamp(18px,2vw,34px)] sm:grid-cols-2 lg:grid-cols-4"
          variants={stagger(0, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {steps.map((s) => (
            <motion.div key={s.no} variants={fadeUp} className="border-t border-linel pt-6">
              <div className="font-serif italic leading-none text-[clamp(34px,3.6vw,52px)]" style={{ color: "#BCB4A8" }}>
                {s.no}
              </div>
              <h3 className="my-[18px] mb-3 text-[13px] uppercase tracking-[0.16em] text-ink">{s.title}</h3>
              <p className="text-[14.5px] leading-[1.7] text-diml">{s.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- INVESTMENT (+ collection cards → booking) ---------------- */
export function Investment() {
  return (
    <section id="invest" className="wrap pad grid grid-cols-1 items-center gap-[clamp(40px,6vw,90px)] py-[clamp(96px,13vw,170px)] lg:grid-cols-2">
      <Reveal>
        <div className="eyebrow nr mb-7">Investment</div>
        <h2 className="t-h2 font-serif font-light">{withEmphasis(investment.heading)}</h2>
        <div className="mt-[22px] font-serif italic text-[clamp(20px,2vw,26px)] text-pearl">{investment.price}</div>
        <p className="mt-[18px] max-w-[44ch] text-[15px] font-light leading-[1.75] text-dim">{investment.body}</p>
        <a href="#guide" className="mt-7 inline-flex items-center gap-[10px] border-b border-lined pb-[7px] text-[12px] uppercase tracking-[0.12em] text-pearl transition-opacity hover:opacity-60">
          Request the full guide →
        </a>
      </Reveal>

      <div className="flex flex-col gap-3">
        {collections.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.08}>
            <div className={`group relative rounded-[6px] border p-6 transition-colors ${c.popular ? "border-pearl/40 bg-noir2" : "border-lined"}`}>
              {c.popular && (
                <span className="absolute right-5 top-6 text-[10px] uppercase tracking-[0.2em] text-dim">Most chosen</span>
              )}
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-[26px]">{c.name}</h3>
                <span className="font-serif italic text-[20px] text-pearl">{c.price}</span>
              </div>
              <ul className="mt-4 space-y-1.5">
                {c.includes.map((it, k) => (
                  <li key={k} className="text-[13.5px] text-dim">— {it}</li>
                ))}
              </ul>
              <button
                onClick={() => selectCollection(c.id)}
                className="mt-5 text-[11px] uppercase tracking-[0.16em] text-pearl underline-offset-4 transition-opacity hover:opacity-60"
              >
                Choose {c.name} →
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
export function About() {
  return (
    <section className="bg-noir2 py-[clamp(90px,12vw,160px)]">
      <div className="wrap pad grid grid-cols-1 items-center gap-[clamp(34px,5vw,80px)] lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <DevImage src={about.portrait} alt="The photographer" className="aspect-[4/5] w-full max-w-[440px]" />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="eyebrow nr mb-[26px]">The photographer</div>
          <h2 className="font-serif font-light text-[clamp(28px,3.6vw,52px)] leading-[1.12]">{withEmphasis(about.heading)}</h2>
          <p className="mt-[22px] max-w-[50ch] text-[15.5px] font-light leading-[1.8] text-dim">{about.body}</p>
          <div className="mt-[26px] font-serif italic text-[26px] text-pearl">{about.signature}</div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- REVIEW ---------------- */
export function Review() {
  return (
    <section className="pad mx-auto max-w-[1040px] py-[clamp(100px,14vw,190px)] text-center">
      <div className="mb-7 text-[13px] tracking-[0.3em] text-pearl">✦ ✦ ✦ ✦ ✦</div>
      <Reveal as="blockquote" className="t-quote font-serif font-light text-pearl">
        {withEmphasis(review.quote)}
      </Reveal>
      <Reveal delay={0.1} className="mt-[34px] text-[12px] uppercase tracking-[0.2em] text-dim">
        {review.by}
      </Reveal>
    </section>
  );
}

/* ---------------- PRESS ---------------- */
export function Press() {
  return (
    <section className="border-y border-lined">
      <div className="pad pt-7 text-center text-[11px] uppercase tracking-[0.28em] text-dim">As featured in</div>
      <div className="py-5">
        <Marquee items={press} />
      </div>
    </section>
  );
}
