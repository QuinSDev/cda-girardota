// Utilidades de movimiento compartidas. Los tiempos salen de las variables CSS (una sola fuente).
import { inView } from 'motion';

const root = document.documentElement;
(window as unknown as { __animOk: boolean }).__animOk = true;

export const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const animOn = () => root.classList.contains('anim') && !reduce();

const css = (n: string) => parseFloat(getComputedStyle(root).getPropertyValue(n)) / 1000;
export const T = {
  resp: css('--dur-respuesta') || 0.2,
  ent: css('--dur-entrada') || 0.7,
  stg: css('--dur-stagger') || 0.07,
};
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Ejecuta la entrada de una sección una sola vez cuando aparece. */
export function alEntrar(el: Element | null, fn: () => void, amount = 0.25) {
  if (!el || !animOn()) return;
  inView(el, () => { fn(); }, { amount });
}
