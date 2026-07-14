"use client";

import { Menu } from "lucide-react";
import { useDashboardStore } from "@/store/dashboardStore";
import { LogoutButton } from "@/components/auth/LogoutButton";
import type { UserRole } from "@/types";

const roleBadgeClasses: Record<UserRole, string> = {
  ADMIN: "bg-brand/15 text-brand-light",
  WORKSHOP: "bg-warning/15 text-warning",
  CLIENT: "bg-success/15 text-success",
};

export function Navbar() {
  const currentUser = useDashboardStore((state) => state.currentUser);
  const toggleSidebar = useDashboardStore((state) => state.toggleSidebar);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-surface-border bg-surface px-4 sm:px-6">
      <button
        type="button"
        onClick={toggleSidebar}
        className="rounded-lg p-2 text-neutral-400 hover:bg-white/5 hover:text-white md:hidden"
        aria-label="Toggle sidebar"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden md:block" />

      <div className="flex items-center gap-3">
        {currentUser && (
          <>
            <span className="text-sm font-medium text-white">{currentUser.name}</span>
            <span
              translate="no"
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${roleBadgeClasses[currentUser.role]}`}
            >
              {currentUser.role}
            </span>
          </>
        )}
        <LogoutButton />
      </div>
    </header>
  );
}
