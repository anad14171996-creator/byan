import * as z from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/dal";
import { getReports } from "@/lib/reports";
import { reportSchema } from "@/lib/validations/resources";

export async function GET() {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return Response.json({ message: "Not authenticated." }, { status: 401 });
  }

  const reports = await getReports(currentUser.id, currentUser.role);

  return Response.json({ reports });
}

export async function POST(request: Request) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return Response.json({ message: "Not authenticated." }, { status: 401 });
  }

  if (currentUser.role === "CLIENT") {
    return Response.json(
      { message: "Not authorized to create reports." },
      { status: 403 }
    );
  }

  const body = await request.json();
  const validatedFields = reportSchema.safeParse(body);

  if (!validatedFields.success) {
    return Response.json(
      { errors: z.flattenError(validatedFields.error) },
      { status: 400 }
    );
  }

  const { vehicleId, dtcCodes, status } = validatedFields.data;

  const vehicleExists = await prisma.vehicle.findUnique({
    where: { id: vehicleId },
    select: { id: true },
  });
  if (!vehicleExists) {
    return Response.json({ message: "Selected vehicle does not exist." }, { status: 404 });
  }

  const parsedCodes = dtcCodes
    .split(",")
    .map((code) => code.trim().toUpperCase())
    .filter(Boolean);

  if (parsedCodes.length === 0) {
    return Response.json(
      { message: "Enter at least one valid DTC code." },
      { status: 400 }
    );
  }

  const report = await prisma.diagnosticReport.create({
    data: { vehicleId, dtcCodes: parsedCodes, status },
  });

  return Response.json({ report }, { status: 201 });
}
