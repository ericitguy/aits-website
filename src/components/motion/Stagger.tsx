"use client";

import { Children, type ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Reveals children in sequence at 60ms intervals.
 *
 * The stagger is capped so that a long list (thirteen industry cards, for
 * instance) does not leave the last item waiting most of a second.
 */
export function Stagger({
  children,
  className,
  gap = 0.06,
  maxDelay = 0.4,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  maxDelay?: number;
}) {
  return (
    <div className={className}>
      {Children.map(children, (child, index) => (
        <Reveal delay={Math.min(index * gap, maxDelay)}>{child}</Reveal>
      ))}
    </div>
  );
}
