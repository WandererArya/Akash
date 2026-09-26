// Brand palette for WebGL — three.js needs literal colours, so they are read
// once from the CSS tokens (single source of truth) with guideline fallbacks.
const fallback = {
  void: "#0f2747",
  glassNavy: "#2d5bb9",
  electricBlue: "#3b82f6",
  amberGold: "#f4ba00",
  softWhite: "#efece4",
  mutedGray: "#9aa3b2",
};

export type BrandColors = typeof fallback;

export function readBrandColors(): BrandColors {
  if (typeof window === "undefined") return fallback;
  const s = getComputedStyle(document.documentElement);
  const get = (name: string, fb: string) => s.getPropertyValue(name).trim() || fb;
  return {
    void: get("--color-void", fallback.void),
    glassNavy: get("--color-glass-navy", fallback.glassNavy),
    electricBlue: get("--color-electric-blue", fallback.electricBlue),
    amberGold: get("--color-amber-gold", fallback.amberGold),
    softWhite: get("--color-soft-white", fallback.softWhite),
    mutedGray: get("--color-muted-gray", fallback.mutedGray),
  };
}
