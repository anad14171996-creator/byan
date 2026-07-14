import "server-only";
import { cache } from "react";
import { prisma } from "@/lib/prisma";
import type { Role } from "@/generated/prisma/client";

export const getReports = cache(async (userId: string, role: Role) => {
  return prisma.diagnosticReport.findMany({
    where: role === "CLIENT" ? { vehicle: { ownerId: userId } } : undefined,
    include: { vehicle: { select: { make: true, model: true, vin: true, year: true } } },
    orderBy: { timestamp: "desc" },
  });
});
