"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EXPO } from "@/lib/anim";
import { collections, bookedDates } from "@/data/content";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const STEPS = ["Date", "Collection", "Details", "Confirm"];
const WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function iso(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
function pretty(isoStr) {
  if (!isoStr) return "";
  const [y, m, d] = isoStr.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/* ---------------- Calendar ---------------- */
function Calendar({ value, onPick }) {
  const today = useMemo(() => {
    const t = new Date();
    return new Date(t.getFullYear(), t.getMonth(), t.getDate());
  }, []);
  const [view, setView] = useState({ y: today.getFullYear(), m: today.getMonth() });

  const firstWeekday = new Date(view.y, view.m, 1).getDay();
  const daysIn = new Date(view.y, view.m + 1, 0).getDate();
  const isCurrentMonth = view.y === today.getFullYear() && view.m === today.getMonth();

  const cells = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysIn; d++) cells.push(d);

  function shift(delta) {
    let m = view.m + delta;
    let y = view.y;
    if (m < 0) { m = 11; y--; }
    if (m > 11) { m = 0; y++; }
    setView({ y, m });
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <button
          onClick={() => shift(-1)}
          disabled={isCurrentMonth}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-lined text-pearl transition-colors enabled:hover:border-pearl disabled:opacity-25"
          aria-label="Previous month"
        >
          ←
        </button>
        <div className="font-serif text-[22px] text-pearl">
          {MONTHS[view.m]} {view.y}
        </div>
        <button
          onClick={() => shift(1)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-lined text-pearl transition-colors hover:border-pearl"
          aria-label="Next month"
        >
          →
        </button>
      </div>

      <div className="mb-2 grid grid-cols-7 text-center text-[10px] uppercase tracking-[0.16em] text-dim">
        {WEEK.map((w) => (
          <div key={w} className="py-1">{w}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <div key={`b${i}`} />;
          const dISO = iso(view.y, view.m, d);
          const dateObj = new Date(view.y, view.m, d);
          const past = dateObj < today;
          const taken = bookedDates.includes(dISO);
          const disabled = past || taken;
          const selected = value === dISO;
          return (
            <button
              key={dISO}
              disabled={disabled}
              onClick={() => onPick(dISO)}
              className={[
                "aspect-square rounded-md text-[14px] transition-colors",
                selected ? "bg-pearl text-noir" : "text-pearl",
                disabled ? "cursor-not-allowed text-dim/30 line-through" : "hover:bg-pearl/10",
              ].join(" ")}
              title={taken ? "Date unavailable" : ""}
            >
              {d}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-4 text-[11px] text-dim">
        <span className="inline-flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm bg-pearl" /> Selected</span>
        <span className="inline-flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm bg-dim/30" /> Unavailable</span>
      </div>
    </div>
  );
}

/* ---------------- Booking ---------------- */
export default function Booking() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [date, setDate] = useState("");
  const [collection, setCollection] = useState("");
  const [form, setForm] = useState({ names: "", email: "", phone: "", location: "", type: "" });
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);

  // Pre-select a collection when chosen from the Investment section
  useEffect(() => {
    const handler = (e) => {
      setCollection(e.detail);
      setStep((s) => (s < 1 ? s : s)); // keep position; collection now highlighted
    };
    window.addEventListener("vera:collection", handler);
    return () => window.removeEventListener("vera:collection", handler);
  }, []);

  const namesOk = form.names.trim() !== "";
  const emailOk = EMAIL.test(form.email.trim());
  const canNext = [Boolean(date), Boolean(collection), namesOk && emailOk, true][step];

  function next() {
    if (step === 2) setTouched(true);
    if (!canNext) return;
    if (step < 3) setStep(step + 1);
  }
  function back() {
    if (step > 0) setStep(step - 1);
  }
  function submit() {
    const lead = { date, collection, ...form };
    // === BOOKING REQUEST: connect to Calendly / Google Calendar / CRM here ===
    // fetch("/api/booking", { method: "POST", body: JSON.stringify(lead) });
    console.log("BOOKING REQUEST:", lead);
    setDone(true);
  }

  const chosen = collections.find((c) => c.id === collection);
  const slide = reduce
    ? {}
    : { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -30 } };

  return (
    <section id="booking" className="relative overflow-hidden py-[clamp(96px,13vw,180px)]">
      <div
        className="pointer-events-none absolute left-1/2 top-[36%] -translate-x-1/2 -translate-y-1/2"
        style={{ width: "80vmax", height: "46vmax", background: "radial-gradient(closest-side,rgba(243,240,234,0.05),transparent)" }}
      />
      <div className="wrap pad relative z-[2]">
        <div className="mb-[clamp(36px,5vw,56px)] text-center">
          <div className="eyebrow mb-6 justify-center">Reserve your date</div>
          <h2 className="t-h2-lg font-serif font-light text-pearl">
            Let&apos;s tell your <em className="italic">story.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-[46ch] text-[15.5px] font-light text-dim">
            Check availability, choose your collection, and request your date in under a minute. We reply within two days.
          </p>
        </div>

        <div className="mx-auto max-w-[760px] rounded-[10px] border border-lined bg-noir2/60 p-[clamp(22px,3vw,44px)]">
          {!done ? (
            <>
              {/* progress */}
              <div className="mb-8 flex items-center gap-2">
                {STEPS.map((label, i) => (
                  <div key={label} className="flex flex-1 items-center gap-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded-full border text-[11px] transition-colors ${
                          i <= step ? "border-pearl bg-pearl text-noir" : "border-lined text-dim"
                        }`}
                      >
                        {i + 1}
                      </div>
                      <span className={`hidden text-[11px] uppercase tracking-[0.14em] sm:block ${i <= step ? "text-pearl" : "text-dim"}`}>
                        {label}
                      </span>
                    </div>
                    {i < STEPS.length - 1 && <div className={`h-px flex-1 ${i < step ? "bg-pearl" : "bg-lined"}`} />}
                  </div>
                ))}
              </div>

              {/* steps */}
              <div className="min-h-[330px]">
                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <motion.div key="s0" {...slide} transition={{ duration: 0.4, ease: EXPO }}>
                      <Calendar value={date} onPick={setDate} />
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div key="s1" {...slide} transition={{ duration: 0.4, ease: EXPO }} className="grid gap-3">
                      {collections.map((c) => {
                        const sel = collection === c.id;
                        return (
                          <button
                            key={c.id}
                            onClick={() => setCollection(c.id)}
                            className={`rounded-[6px] border p-5 text-left transition-colors ${sel ? "border-pearl bg-pearl/5" : "border-lined hover:border-pearl/50"}`}
                          >
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="font-serif text-[24px] text-pearl">{c.name}</span>
                              <span className="font-serif italic text-[19px] text-pearl">{c.price}</span>
                            </div>
                            <div className="mt-2 text-[13px] text-dim">{c.includes.join(" · ")}</div>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="s2" {...slide} transition={{ duration: 0.4, ease: EXPO }} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Input label="Your names *" value={form.names} onChange={(v) => setForm({ ...form, names: v })} placeholder="Aria & Daniel" invalid={touched && !namesOk} />
                      <Input label="Email *" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="you@email.com" invalid={touched && !emailOk} />
                      <Input label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="Optional" />
                      <Input label="Where is the wedding?" value={form.location} onChange={(v) => setForm({ ...form, location: v })} placeholder="City, country" />
                      <div className="sm:col-span-2">
                        <label className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-dim">Type of wedding</label>
                        <select className="field-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                          <option value="">Select…</option>
                          <option>Local</option>
                          <option>Destination / abroad</option>
                          <option>Elopement</option>
                          <option>Not sure yet</option>
                        </select>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div key="s3" {...slide} transition={{ duration: 0.4, ease: EXPO }}>
                      <div className="space-y-3 rounded-[6px] border border-lined p-5">
                        <Row k="Date" v={pretty(date)} />
                        <Row k="Collection" v={chosen ? `${chosen.name} — ${chosen.price}` : "—"} />
                        <Row k="Names" v={form.names} />
                        <Row k="Email" v={form.email} />
                        {form.phone && <Row k="Phone" v={form.phone} />}
                        {form.location && <Row k="Location" v={form.location} />}
                        {form.type && <Row k="Type" v={form.type} />}
                      </div>
                      <p className="mt-4 text-[13px] leading-[1.6] text-dim">
                        Submitting puts a <span className="text-pearl">soft hold</span> on your date for 48 hours while we confirm. No payment is taken now.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* nav */}
              <div className="mt-8 flex items-center justify-between gap-4">
                <button
                  onClick={back}
                  className={`text-[12px] uppercase tracking-[0.12em] text-dim transition-opacity hover:text-pearl ${step === 0 ? "pointer-events-none opacity-0" : ""}`}
                >
                  ← Back
                </button>
                {step < 3 ? (
                  <button className="btn" onClick={next} disabled={!canNext}>
                    <span>Continue →</span>
                  </button>
                ) : (
                  <button className="btn" onClick={submit}>
                    <span>Request this date →</span>
                  </button>
                )}
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EXPO }}
              className="py-[clamp(30px,5vw,50px)] text-center"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-pearl">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="var(--color-pearl)" strokeWidth="1.4">
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
              </div>
              <h3 className="font-serif font-light text-[clamp(26px,3.6vw,42px)] text-pearl">
                Your date is on hold.
              </h3>
              <p className="mx-auto mt-4 max-w-[44ch] text-[15px] font-light text-dim">
                We&apos;ve reserved {pretty(date)} for 48 hours and will email {form.email || "you"} within two days to confirm your {chosen?.name} collection. Keep an eye on your inbox.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

function Input({ label, value, onChange, placeholder, type = "text", invalid }) {
  return (
    <div>
      <label className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-dim">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`field-input ${invalid ? "invalid" : ""}`}
      />
    </div>
  );
}

function Row({ k, v }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-lined pb-3 last:border-0 last:pb-0">
      <span className="text-[11px] uppercase tracking-[0.16em] text-dim">{k}</span>
      <span className="text-right text-[15px] text-pearl">{v}</span>
    </div>
  );
}
