export const EXPO = [0.16, 1, 0.3, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EXPO } },
};

export const stagger = (delay = 0, each = 0.1) => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren: delay } },
});

export const viewportOnce = { once: true, margin: "0px 0px -8% 0px" };

// utility: render "*italic*" markers as <em>
export function withEmphasis(text) {
  const parts = String(text).split(/(\*[^*]+\*)/g);
  return parts.map((p, i) =>
    p.startsWith("*") && p.endsWith("*") ? (
      <em key={i} className="italic">{p.slice(1, -1)}</em>
    ) : (
      <span key={i}>{p}</span>
    )
  );
}
