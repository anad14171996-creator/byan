import { redirect } from "next/navigation";
import { Car, ClipboardList, Users } from "lucide-react";
import { getCurrentUser } from "@/lib/dal";
import { getDashboardStats } from "@/lib/stats";
import { StatCard } from "@/components/dashboard/StatCard";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const stats = await getDashboardStats(user.id, user.role);

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Welcome back, {user.name}</h1>
        <p className="text-sm text-neutral-400">Here&apos;s what&apos;s happening across Bayan.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Vehicles" value={stats.vehicles} icon={Car} accent="brand" />
        <StatCard label="Reports" value={stats.reports} icon={ClipboardList} accent="success" />
        {user.role === "ADMIN" && (
          <StatCard label="Total Users" value={stats.users} icon={Users} accent="warning" />
        )}
      </div>
    </div>
  );
}
