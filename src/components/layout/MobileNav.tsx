"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, bookingHref } from "@/content/site";

/**
 * Mobile navigation panel.
 *
 * Handles the accessibility obligations a nav panel carries: focus moves
 * into the panel on open, Escape closes it, focus returns to the trigger
 * on close, and background scroll is locked while it is open.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) triggerRef.current?.focus({ preventScroll: true });
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-500/25 dark:border-off-white/20"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div
          id="mobile-nav-panel"
          ref={panelRef}
          className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto bg-white px-6 py-8 dark:bg-petrol-900"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-gray-500/10 py-4 text-h3 font-bold transition-colors hover:text-green-700 dark:border-off-white/10 dark:hover:text-teal-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Button asChild size="lg" className="mt-8 w-full">
            <Link href={bookingHref} onClick={() => setOpen(false)}>
              Book a Consultation
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
