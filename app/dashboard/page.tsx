import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import DashboardCards from "@/components/dashboard/DashboardCards";

export default function DashboardPage() {
  return (
    <div className="flex">

      <Sidebar />

      <main className="flex-1 bg-slate-100 min-h-screen">

        <Topbar />

        <div className="p-8">

          <DashboardCards />

        </div>

      </main>

    </div>
  );
}