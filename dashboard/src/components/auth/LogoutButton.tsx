"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useDashboardStore } from "@/store/dashboardStore";

export function LogoutButton({ className }: { className?: string }) {
  const router = useRouter();
  const setCurrentUser = useDashboardStore((state) => state.setCurrentUser);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setCurrentUser(null);
      router.push("/login");
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <Button onClick={handleLogout} isLoading={isLoggingOut} className={className}>
      {isLoggingOut ? "Logging out..." : "Log out"}
    </Button>
  );
}
