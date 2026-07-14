import { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
}

export function Select({ label, error, id, children, ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
        {label}
      </label>
      <select
        id={id}
        className={`rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors
          bg-white dark:bg-neutral-900
          text-neutral-900 dark:text-neutral-100
          focus:ring-2 focus:ring-brand focus:border-brand
          ${error ? "border-danger" : "border-neutral-300 dark:border-neutral-700"}`}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p translate="no" className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
