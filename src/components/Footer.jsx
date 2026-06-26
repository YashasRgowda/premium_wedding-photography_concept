"use client";

import { brand } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-lined bg-noir2 px-[var(--pad)] pb-10 pt-[clamp(54px,6vw,84px)]">
      <div className="wrap grid grid-cols-2 gap-10 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <div className="font-serif font-medium text-pearl" style={{ fontSize: "clamp(46px,6vw,88px)", letterSpacing: "0.1em", paddingLeft: "0.1em", lineHeight: 1 }}>
            {brand.name}
          </div>
          <p className="mt-4 max-w-[30ch] text-[13.5px] leading-[1.65] text-dim">
            A wedding atelier. Photographing and filming love stories — local roots, worldwide weddings.
          </p>
        </div>

        <div>
          <div className="mb-[18px] text-[11px] uppercase tracking-[0.2em] text-dim">Studio</div>
          <span className="mb-[10px] block text-[13.5px] text-dim">{brand.studioLine1}</span>
          <span className="block text-[13.5px] text-dim">{brand.studioLine2}</span>
        </div>

        <div>
          <div className="mb-[18px] text-[11px] uppercase tracking-[0.2em] text-dim">Contact</div>
          <a href={`mailto:${brand.email}`} className="mb-[10px] block text-[13.5px] text-dim transition-colors hover:text-pearl">{brand.email}</a>
          <a href={brand.phoneHref} className="block text-[13.5px] text-dim transition-colors hover:text-pearl">{brand.phone}</a>
        </div>

        <div>
          <div className="mb-[18px] text-[11px] uppercase tracking-[0.2em] text-dim">Follow</div>
          {brand.socials.map((s) => (
            <a key={s.label} href={s.href} className="mb-[10px] block text-[13.5px] text-dim transition-colors hover:text-pearl">{s.label}</a>
          ))}
        </div>
      </div>

      <div className="wrap mt-[clamp(46px,6vw,74px)] flex flex-wrap justify-between gap-[18px] border-t border-lined pt-[22px] text-[11.5px] tracking-[0.05em] text-dim">
        <span>© {new Date().getFullYear()} {brand.name} Studio — concept presentation.</span>
        <a href="#top" className="inline-flex items-center gap-2 uppercase tracking-[0.18em] transition-colors hover:text-pearl">Back to top ↑</a>
      </div>
    </footer>
  );
}
