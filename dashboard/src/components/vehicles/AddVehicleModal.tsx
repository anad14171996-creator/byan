"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

type FieldErrors = {
  vin?: string[];
  make?: string[];
  model?: string[];
  year?: string[];
};

export function AddVehicleModal() {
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
    const vin = formData.get("vin");
    const make = formData.get("make");
    const model = formData.get("model");
    const year = formData.get("year");

    try {
      const response = await fetch("/api/vehicles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vin, make, model, year: Number(year) }),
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
        Add Vehicle
      </Button>

      <Modal isOpen={isOpen} onClose={close} title="Add Vehicle">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input id="vin" name="vin" label="VIN" placeholder="1HGCM82633A004352" required error={fieldErrors.vin?.[0]} />
          <Input id="make" name="make" label="Make" placeholder="Toyota" required error={fieldErrors.make?.[0]} />
          <Input id="model" name="model" label="Model" placeholder="Camry" required error={fieldErrors.model?.[0]} />
          <Input id="year" name="year" type="number" label="Year" placeholder="2020" required error={fieldErrors.year?.[0]} />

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
              {isSubmitting ? "Adding..." : "Add Vehicle"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
