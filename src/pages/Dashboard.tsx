import DashboardLayout from "../components/layout/DashboardLayout";
import StatCard from "../components/ui/StatCard";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold mb-6">
        Overview
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Revenue" value="$12,450" />
        <StatCard title="Users" value="1,240" />
        <StatCard title="Growth" value="+18%" />
      </div>
    </DashboardLayout>
  );
}