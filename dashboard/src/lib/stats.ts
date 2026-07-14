import "server-only";
import { cache } from "react";
import { prisma } from "@/lib/prisma";
import type { Role } from "@/generated/prisma/client";

export const getDashboardStats = cache(async (userId: string, role: Role) => {
  const isClient = role === "CLIENT";

  const [vehicles, reports, users] = await Promise.all([
    prisma.vehicle.count({
      where: isClient ? { ownerId: userId } : undefined,
    }),
    prisma.diagnosticReport.count({
      where: isClient ? { vehicle: { ownerId: userId } } : undefined,
    }),
    prisma.user.count(),
  ]);

  return { vehicles, reports, users };
});
