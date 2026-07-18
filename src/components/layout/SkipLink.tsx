/**
 * Keyboard users must be able to bypass the navigation. WCAG 2.2 AA,
 * success criterion 2.4.1.
 */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-petrol-900 focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
    >
      Skip to main content
    </a>
  );
}
