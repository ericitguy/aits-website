import { Reveal } from "@/components/motion/Reveal";

export function SectionHeader({
  eyebrow,
  title,
  description,
  onDark = false,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  onDark?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={`${align === "center" ? "text-center" : ""} ${className}`.trim() || undefined}>
      {eyebrow && (
        <p
          className={`mb-4 font-semibold uppercase tracking-[0.18em] text-small ${
            onDark ? "text-teal-400" : "text-green-700 dark:text-teal-400"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2 className={`max-w-[24ch] text-h2 font-extrabold ${align === "center" ? "mx-auto" : ""}`}>
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-[62ch] text-lg ${align === "center" ? "mx-auto" : ""} ${
            onDark ? "text-off-white/75" : "text-gray-500 dark:text-off-white/75"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

/** Consistent vertical rhythm: 96px mobile, 160px desktop. */
export function Section({
  children,
  tone = "light",
  className = "",
  id,
}: {
  children: React.ReactNode;
  tone?: "light" | "muted" | "dark";
  className?: string;
  id?: string;
}) {
  const toneClass =
    tone === "dark"
      ? "bg-petrol-900 text-off-white"
      : tone === "muted"
        ? "bg-gray-50 dark:bg-petrol-800"
        : "bg-white dark:bg-petrol-900";

  return (
    <section id={id} className={`${toneClass} py-24 lg:py-40 ${className}`}>
      <div className="mx-auto max-w-7xl px-6">{children}</div>
    </section>
  );
}
