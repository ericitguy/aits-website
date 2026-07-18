"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig, bookingHref } from "@/content/site";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-white/85 backdrop-blur-md transition-shadow dark:bg-petrol-900/85",
        scrolled && "shadow-sm border-b border-gray-500/10 dark:border-off-white/10",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-6">
        <Link href="/" className="flex shrink-0 items-center" aria-label="AITS home">
          {/* Interim wordmark — replace with the real asset. See public/logo-aits.svg. */}
          <Image
            src="/logo-aits.svg"
            alt="Appiah Information Technology Systems"
            width={150}
            height={48}
            priority
            className="h-11 w-auto dark:brightness-0 dark:invert"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-7">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-small font-semibold text-charcoal/80 transition-colors hover:text-green-700 dark:text-off-white/80 dark:hover:text-teal-400"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href={bookingHref}>Book a Consultation</Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
