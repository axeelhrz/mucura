import DashboardClient from "@/components/dashboard/dashboard-client";

export default async function AdminPage() {
  // No necesitamos verificar auth aquí porque el layout padre ya lo hace
  return (
    <div className="flex flex-col p-4">
      <DashboardClient />
    </div>
  );
}