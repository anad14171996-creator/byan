import { redirect } from "next/navigation";
import { Users } from "lucide-react";
import { getCurrentUser } from "@/lib/dal";

export default async function UsersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  // Authorization is enforced here, independent of the Sidebar's nav filter,
  // which only hides the link cosmetically and is not a security boundary.
  if (user.role !== "ADMIN") redirect("/dashboard");

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-16 text-center">
      <Users className="h-10 w-10 text-neutral-500" />
      <h2 className="text-lg font-semibold text-white">Users</h2>
      <p className="text-sm text-neutral-400">User management is coming soon.</p>
    </div>
  );
}
