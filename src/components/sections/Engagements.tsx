import type { Engagement } from "@/content/schema";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function formatDate(value: string): string {
  const [year, month] = value.split("-");
  const index = Number(month) - 1;
  return `${MONTHS[index] ?? ""} ${year ?? ""}`.trim();
}

/**
 * Training and speaking record.
 *
 * ATTRIBUTION IS THE POINT OF THIS COMPONENT. Where an engagement was
 * delivered through a partner, that partner is named inline. Rendering
 * these organisations without the partner framing would present them as
 * AITS clients, which they are not. See spec section 1.
 *
 * Text only — no third-party logos appear anywhere on this site.
 */
export function Engagements({
  items,
  limit,
}: {
  items: Engagement[];
  limit?: number;
}) {
  const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date));
  const shown = limit ? sorted.slice(0, limit) : sorted;

  return (
    <ul className="mt-12 divide-y divide-gray-500/15 dark:divide-off-white/10">
      {shown.map((item, index) => (
        <li
          key={`${item.organisation}-${item.date}-${index}`}
          className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
        >
          <div>
            <p className="font-semibold">{item.title}</p>
            <p className="text-small text-gray-500 dark:text-off-white/70">
              {item.organisation}
              {item.partner && (
                <span className="italic"> — in partnership with {item.partner}</span>
              )}
            </p>
          </div>
          <p className="shrink-0 text-small tabular-nums text-gray-500 dark:text-off-white/60">
            {formatDate(item.date)}
          </p>
        </li>
      ))}
    </ul>
  );
}
