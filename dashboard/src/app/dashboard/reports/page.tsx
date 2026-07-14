import { redirect } from "next/navigation";
import { ClipboardList } from "lucide-react";
import { getCurrentUser } from "@/lib/dal";
import { getReports } from "@/lib/reports";
import { getVehicles } from "@/lib/vehicles";
import { AddReportModal } from "@/components/reports/AddReportModal";

const STATUS_STYLES: Record<string, string> = {
  Pending: "bg-warning/10 text-warning",
  "In Progress": "bg-brand/10 text-brand-light",
  Completed: "bg-success/10 text-success",
  Failed: "bg-danger/10 text-danger",
};

export default async function ReportsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [reports, vehicles] = await Promise.all([
    getReports(user.id, user.role),
    getVehicles(user.id, user.role),
  ]);

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Reports</h1>
          <p className="text-sm text-neutral-400">Diagnostic reports across your vehicles.</p>
        </div>
        {user.role !== "CLIENT" && <AddReportModal vehicles={vehicles} />}
      </div>

      {reports.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-surface-border bg-surface p-16 text-center">
          <ClipboardList className="h-10 w-10 text-neutral-500" />
          <h2 className="text-lg font-semibold text-white">No reports yet</h2>
          <p className="text-sm text-neutral-400">Diagnostic reports will show up here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {reports.map((report) => (
            <div key={report.id} className="rounded-xl border border-surface-border bg-surface p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-white">
                    {report.vehicle.make} {report.vehicle.model} ({report.vehicle.year})
                  </p>
                  <p className="text-sm text-neutral-400">VIN: {report.vehicle.vin}</p>
                </div>
                <span
                  translate="no"
                  className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[report.status] ?? "bg-white/5 text-neutral-300"}`}
                >
                  {report.status}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {report.dtcCodes.map((code) => (
                  <span
                    key={code}
                    translate="no"
                    className="rounded-full bg-danger/10 px-2 py-0.5 text-xs font-medium text-danger"
                  >
                    {code}
                  </span>
                ))}
              </div>

              <p className="mt-3 text-xs text-neutral-500">
                {new Date(report.timestamp).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
