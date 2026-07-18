import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge has to be told about our custom font-size scale.
 *
 * Without this it classifies `text-small` / `text-body` / `text-display`
 * as text COLOUR utilities, so a class list like
 * `text-white ... text-small` looks like a conflict and the colour is
 * silently dropped. That shipped white-on-green buttons rendering with
 * inherited charcoal text at 2.65:1 — a WCAG failure that only surfaced
 * in a Lighthouse audit, because the class string still looked correct.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display", "h1", "h2", "h3", "body", "small"] },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
