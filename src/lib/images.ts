// Helpers para usar las imágenes optimizadas con srcset responsive.

const SIZES = [640, 1024, 1600, 2400] as const;

export function srcSet(name: string) {
  return SIZES.map((w) => `/images/optimized/${name}-${w}.webp ${w}w`).join(", ");
}

export function fallback(name: string) {
  return `/images/optimized/${name}-1600.webp`;
}

export function placeholderBg(token: string) {
  // very-low-detail color placeholder while large image loads
  return { background: `var(--color-${token})` };
}
