"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * Scroll-triggered reveal: 20px rise over 500ms.
 *
 * Deliberately not using a motion library. The hidden state is applied in
 * a layout effect rather than during render, so server and client produce
 * identical markup — a library that renders `opacity: 0` inline on the
 * client only causes a hydration mismatch, and React warns that such
 * attributes "won't be patched up", which can strand content invisible.
 *
 * The progressive-enhancement consequence is the right one: without
 * JavaScript, or before hydration, the content is simply visible.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = `opacity 500ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 500ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`;
    element.style.willChange = "opacity, transform";

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        element.style.opacity = "1";
        element.style.transform = "none";
        // Reveal happens once. Release the observer and the compositor hint.
        window.setTimeout(() => {
          element.style.willChange = "auto";
        }, 600 + delay * 1000);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -80px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
