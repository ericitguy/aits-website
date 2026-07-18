import * as React from "react";
import { cn } from "@/lib/utils";

const fieldBase =
  "w-full rounded-lg border bg-white px-4 py-3 text-body transition-colors " +
  "border-gray-500/30 placeholder:text-gray-500/70 " +
  "aria-[invalid=true]:border-red-600 aria-[invalid=true]:bg-red-50/50 " +
  "dark:bg-petrol-800 dark:border-off-white/20 dark:text-off-white";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn(fieldBase, "h-12", className)} {...props} />
  ),
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cn(fieldBase, "min-h-32 resize-y", className)} {...props} />
));
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, ...props }, ref) => (
  <select ref={ref} className={cn(fieldBase, "h-12", className)} {...props} />
));
Select.displayName = "Select";

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("block font-semibold text-small mb-2", className)} {...props} />;
}

export function FieldError({ children, id }: { children?: string; id: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 text-small text-red-700 dark:text-red-400">
      {children}
    </p>
  );
}
