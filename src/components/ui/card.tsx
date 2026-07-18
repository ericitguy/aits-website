import * as React from "react";
import { cn } from "@/lib/utils";

export const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-xl border border-gray-500/15 bg-white p-6 transition-all duration-200",
        "hover:-translate-y-0.5 hover:shadow-lg hover:border-green-600/30",
        "dark:bg-petrol-800 dark:border-off-white/10 dark:hover:border-teal-400/40",
        className,
      )}
      {...props}
    />
  ),
);
Card.displayName = "Card";

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-h3 font-bold", className)} {...props} />;
}

export function CardBody({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("mt-3 text-gray-500 dark:text-off-white/75 max-w-[68ch]", className)}
      {...props}
    />
  );
}
