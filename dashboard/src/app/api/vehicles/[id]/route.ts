import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/dal";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return Response.json({ message: "Not authenticated." }, { status: 401 });
  }

  const { id } = await params;

  const vehicle = await prisma.vehicle.findUnique({ where: { id } });
  if (!vehicle) {
    return Response.json({ message: "Vehicle not found." }, { status: 404 });
  }

  if (currentUser.role === "CLIENT" && vehicle.ownerId !== currentUser.id) {
    return Response.json(
      { message: "You can only delete your own vehicles." },
      { status: 403 }
    );
  }

  await prisma.vehicle.delete({ where: { id } });

  return Response.json({ message: "Vehicle deleted." }, { status: 200 });
}
