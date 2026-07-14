"use client";

import { useLayoutEffect } from "react";
import { useDashboardStore } from "@/store/dashboardStore";
import type { User } from "@/types";

export function AuthHydrator({
  initialUser,
  children,
}: {
  initialUser: User | null;
  children: React.ReactNode;
}) {
  const setCurrentUser = useDashboardStore((state) => state.setCurrentUser);
  const setIsLoadingUser = useDashboardStore((state) => state.setIsLoadingUser);

  useLayoutEffect(() => {
    setCurrentUser(initialUser);
    setIsLoadingUser(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return children;
}
