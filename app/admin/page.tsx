import DashboardCards from "@/components/admin/DashboardCards";

export default function AdminPage() {
  return (
    <div>
      <DashboardCards />

      <div className="bg-white rounded-xl shadow mt-10 p-8">
        <h2 className="text-3xl font-bold mb-6">
          Welcome Administrator 👋
        </h2>

        <p className="text-gray-600">
          Welcome to the Future Learn Academy Learning Management System.
        </p>

        <p className="text-gray-600 mt-3">
          Use the left menu to manage Courses, Students, Payments,
          Certificates and Internships.
        </p>
      </div>
    </div>
  );
}