import type { LucideIcon } from "lucide-react";

const accentClasses = {
  brand: "bg-brand/10 text-brand-light",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
} as const;

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  accent?: keyof typeof accentClasses;
}

export function StatCard({ label, value, icon: Icon, accent = "brand" }: StatCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-surface-border bg-surface p-6">
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${accentClasses[accent]}`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-3xl font-semibold text-white">{value.toLocaleString("en-US")}</p>
        <p className="text-sm text-neutral-400">{label}</p>
      </div>
    </div>
  );
}
