import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

let prismaInstance: PrismaClient;

if (typeof window === "undefined") {
  const connectionString = process.env.DATABASE_URL;
  
  // We need to provide a fallback or check so that build doesn't crash if env is missing
  if (!connectionString) {
    // Return a proxy/lazy-loaded client to avoid crashing at build/generation time
    prismaInstance = new Proxy({} as PrismaClient, {
      get() {
        throw new Error(
          "Prisma Client cannot be used because DATABASE_URL is not defined in your environment."
        );
      },
    });
  } else {
    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);

    prismaInstance =
      globalForPrisma.prisma ??
      new PrismaClient({
        adapter,
        log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
      });

    if (process.env.NODE_ENV !== "production") {
      globalForPrisma.prisma = prismaInstance;
    }
  }
} else {
  // Client-side fallback (Prisma should not be run on the client)
  prismaInstance = null as unknown as PrismaClient;
}

export const prisma = prismaInstance;
