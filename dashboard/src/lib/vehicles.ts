import "server-only";
import { cache } from "react";
import { prisma } from "@/lib/prisma";
import type { Role } from "@/generated/prisma/client";

export const getVehicles = cache(async (userId: string, role: Role) => {
  return prisma.vehicle.findMany({
    where: role === "CLIENT" ? { ownerId: userId } : undefined,
    include: { owner: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
});
