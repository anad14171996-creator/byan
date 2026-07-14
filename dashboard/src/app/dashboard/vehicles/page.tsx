import { redirect } from "next/navigation";
import { Car } from "lucide-react";
import { getCurrentUser } from "@/lib/dal";
import { getVehicles } from "@/lib/vehicles";
import { AddVehicleModal } from "@/components/vehicles/AddVehicleModal";
import { DeleteVehicleButton } from "@/components/vehicles/DeleteVehicleButton";

export default async function VehiclesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const vehicles = await getVehicles(user.id, user.role);

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Vehicles</h1>
          <p className="text-sm text-neutral-400">Manage registered vehicles.</p>
        </div>
        <AddVehicleModal />
      </div>

      {vehicles.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-surface-border bg-surface p-16 text-center">
          <Car className="h-10 w-10 text-neutral-500" />
          <h2 className="text-lg font-semibold text-white">No vehicles yet</h2>
          <p className="text-sm text-neutral-400">Add a vehicle to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="rounded-xl border border-surface-border bg-surface p-5">
              <p className="font-semibold text-white">
                {vehicle.make} {vehicle.model} ({vehicle.year})
              </p>
              <p className="text-sm text-neutral-400">VIN: {vehicle.vin}</p>
              {user.role !== "CLIENT" && (
                <p className="text-sm text-neutral-400">Owner: {vehicle.owner.name}</p>
              )}
              {(user.role !== "CLIENT" || vehicle.ownerId === user.id) && (
                <DeleteVehicleButton
                  vehicleId={vehicle.id}
                  vehicleLabel={`${vehicle.make} ${vehicle.model}`}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
