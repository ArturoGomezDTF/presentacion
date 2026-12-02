// Modo ligero para teléfonos y tabletas: sin desenfoques animados (muy caros en GPU móvil) y con menos elementos en movimiento.
export const LITE =
  typeof window !== "undefined" &&
  (window.matchMedia?.("(pointer: coarse)").matches || window.innerWidth < 900);

/** Desenfoque solo en escritorio. Se esparce dentro de initial/animate/exit. */
export const B = (px: number) => (LITE ? {} : { filter: `blur(${px}px)` });
