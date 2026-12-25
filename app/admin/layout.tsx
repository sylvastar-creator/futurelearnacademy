import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminTopbar from "@/components/admin/AdminTopbar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <AdminSidebar />

      <main className="flex-1 bg-gray-100 min-h-screen">
        <AdminTopbar />

        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}