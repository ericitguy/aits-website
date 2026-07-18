import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap",
  {
    variants: {
      variant: {
        /**
         * green-700, not the brand green-600: white on green-600 measures
         * 4.45:1 and fails WCAG AA. Do not "correct" this to the brand
         * colour — tests/contrast.test.ts documents why.
         *
         * Hover DARKENS rather than lightens, for the same reason: contrast
         * requirements apply to every state, and hovering onto the brand
         * green would drop the button below AA mid-interaction.
         */
        primary: "bg-green-700 text-white hover:bg-green-800 hover:-translate-y-0.5 shadow-sm",
        secondary: "bg-petrol-900 text-white hover:bg-petrol-800 hover:-translate-y-0.5 shadow-sm",
        ghost:
          "bg-transparent text-petrol-900 border border-petrol-700/25 hover:bg-gray-50 dark:text-off-white dark:border-off-white/25 dark:hover:bg-petrol-800",
        onDark:
          "bg-white text-petrol-900 hover:bg-gray-50 hover:-translate-y-0.5 shadow-sm",
      },
      size: {
        sm: "h-9 px-4 text-small",
        md: "h-11 px-6 text-body",
        lg: "h-13 px-8 text-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
