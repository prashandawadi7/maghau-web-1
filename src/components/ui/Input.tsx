import { cn } from "@/lib/utils";
import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  trailingIcon?: ReactNode;
}

/**
 * Form input primitive with a built-in label + error message slot, so
 * every auth form gets consistent spacing/typography for validation
 * feedback without repeating markup. Uses forwardRef so React Hook
 * Form's register() can attach directly to the underlying <input>.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, trailingIcon, className, id, ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={inputId} className="text-sm font-medium text-ink">
          {label}
        </label>
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            className={cn(
              "h-11 w-full rounded-xl border border-border bg-white px-4 text-sm text-ink placeholder:text-ink-muted/70",
              "transition-colors duration-200 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20",
              error && "border-red-400 focus:border-red-500 focus:ring-red-500/20",
              trailingIcon && "pr-11",
              className,
            )}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
          {trailingIcon && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-3.5">
              {trailingIcon}
            </div>
          )}
        </div>
        {error && (
          <p id={`${inputId}-error`} className="text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
