"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { REPORT_STATUSES } from "@/lib/validations/resources";

interface VehicleOption {
  id: string;
  make: string;
  model: string;
  vin: string;
}

type FieldErrors = {
  vehicleId?: string[];
  dtcCodes?: string[];
  status?: string[];
};

export function AddReportModal({ vehicles }: { vehicles: VehicleOption[] }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function close() {
    setIsOpen(false);
    setFormMessage(null);
    setFieldErrors({});
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage(null);
    setFieldErrors({});
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const vehicleId = formData.get("vehicleId");
    const dtcCodes = formData.get("dtcCodes");
    const status = formData.get("status");

    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vehicleId, dtcCodes, status }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors?.fieldErrors) {
          setFieldErrors(data.errors.fieldErrors);
        }
        setFormMessage(data.message ?? null);
        return;
      }

      close();
      router.refresh();
    } catch {
      setFormMessage("Could not reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        <Plus className="h-4 w-4" />
        Add Report
      </Button>

      <Modal isOpen={isOpen} onClose={close} title="Add Report">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Select id="vehicleId" name="vehicleId" label="Vehicle" required error={fieldErrors.vehicleId?.[0]} defaultValue="">
            <option value="" disabled>
              Select a vehicle
            </option>
            {vehicles.map((vehicle) => (
              <option key={vehicle.id} value={vehicle.id}>
                {vehicle.make} {vehicle.model} — {vehicle.vin}
              </option>
            ))}
          </Select>

          <Input
            id="dtcCodes"
            name="dtcCodes"
            label="DTC Codes"
            placeholder="P0300, P0171"
            required
            error={fieldErrors.dtcCodes?.[0]}
          />

          <Select id="status" name="status" label="Status" required error={fieldErrors.status?.[0]} defaultValue={REPORT_STATUSES[0]}>
            {REPORT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </Select>

          {formMessage && (
            <p translate="no" className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
              {formMessage}
            </p>
          )}

          <div className="mt-2 flex justify-end gap-3">
            <Button type="button" onClick={close} className="bg-transparent hover:bg-white/5">
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add Report"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
