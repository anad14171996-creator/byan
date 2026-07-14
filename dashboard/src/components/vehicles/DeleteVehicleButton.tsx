"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

export function DeleteVehicleButton({
  vehicleId,
  vehicleLabel,
}: {
  vehicleId: string;
  vehicleLabel: string;
}) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleDelete() {
    setIsDeleting(true);
    setErrorMessage(null);

    try {
      const response = await fetch(`/api/vehicles/${vehicleId}`, { method: "DELETE" });
      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.message ?? "Could not delete this vehicle.");
        return;
      }

      setIsOpen(false);
      router.refresh();
    } catch {
      setErrorMessage("Could not reach the server. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-danger hover:text-danger/80"
      >
        <Trash2 className="h-4 w-4" />
        Delete
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Delete Vehicle">
        <p className="text-sm text-neutral-300">
          Are you sure you want to delete <span className="font-medium text-white">{vehicleLabel}</span>?
          This will also permanently delete all of its diagnostic reports. This cannot be undone.
        </p>

        {errorMessage && (
          <p translate="no" className="mt-3 rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
            {errorMessage}
          </p>
        )}

        <div className="mt-4 flex justify-end gap-3">
          <Button type="button" onClick={() => setIsOpen(false)} className="bg-transparent hover:bg-white/5">
            Cancel
          </Button>
          <Button type="button" onClick={handleDelete} isLoading={isDeleting} className="bg-danger hover:bg-danger/80">
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </Modal>
    </>
  );
}
