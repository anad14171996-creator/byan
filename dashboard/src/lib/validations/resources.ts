import * as z from "zod";

const CURRENT_YEAR = new Date().getFullYear();

export const vehicleSchema = z.object({
  vin: z
    .string()
    .trim()
    .min(5, { error: "VIN must be at least 5 characters." })
    .max(32, { error: "VIN must be at most 32 characters." }),
  make: z.string().trim().min(1, { error: "Make is required." }),
  model: z.string().trim().min(1, { error: "Model is required." }),
  year: z.coerce
    .number()
    .int({ error: "Year must be a whole number." })
    .min(1900, { error: "Year must be 1900 or later." })
    .max(CURRENT_YEAR + 1, { error: `Year must be ${CURRENT_YEAR + 1} or earlier.` }),
});

export type VehicleInput = z.infer<typeof vehicleSchema>;

export const REPORT_STATUSES = ["Pending", "In Progress", "Completed", "Failed"] as const;

export const reportSchema = z.object({
  vehicleId: z.string().trim().min(1, { error: "Vehicle is required." }),
  dtcCodes: z.string().trim().min(1, { error: "Enter at least one DTC code." }),
  status: z.enum(REPORT_STATUSES, { error: "Select a valid status." }),
});

export type ReportInput = z.infer<typeof reportSchema>;
