import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

export function Button({
  isLoading,
  disabled,
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      translate="no"
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5
        text-sm font-semibold text-white transition-colors
        hover:bg-brand-dark
        disabled:cursor-not-allowed disabled:opacity-60
        ${className}`}
      {...props}
    >
      <span
        aria-hidden={!isLoading}
        className={`h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-white/40 border-t-white ${
          isLoading ? "inline-block" : "hidden"
        }`}
      />
      <span>{children}</span>
    </button>
  );
}
