import * as z from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/dal";
import { getVehicles } from "@/lib/vehicles";
import { vehicleSchema } from "@/lib/validations/resources";

export async function GET() {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return Response.json({ message: "Not authenticated." }, { status: 401 });
  }

  const vehicles = await getVehicles(currentUser.id, currentUser.role);

  return Response.json({ vehicles });
}

export async function POST(request: Request) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return Response.json({ message: "Not authenticated." }, { status: 401 });
  }

  const body = await request.json();
  const validatedFields = vehicleSchema.safeParse(body);

  if (!validatedFields.success) {
    return Response.json(
      { errors: z.flattenError(validatedFields.error) },
      { status: 400 }
    );
  }

  const { vin, make, model, year } = validatedFields.data;

  const existingVehicle = await prisma.vehicle.findUnique({ where: { vin } });
  if (existingVehicle) {
    return Response.json(
      { message: "A vehicle with this VIN already exists." },
      { status: 409 }
    );
  }

  const vehicle = await prisma.vehicle.create({
    data: { vin, make, model, year, ownerId: currentUser.id },
  });

  return Response.json({ vehicle }, { status: 201 });
}
