
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getApplications } from "@/lib/firestore/internshipService";

interface InternshipApplication {
  id: string;
  studentName?: string;
  internshipTitle?: string;
  status?: string;
}

export default function AdminInternshipsPage() {
  const [applications, setApplications] = useState<InternshipApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadApplications() {
      try {
        const data = await getApplications();
        setApplications(data as InternshipApplication[]);
      } catch (err) {
        console.error("Unable to load internship applications:", err);
        setError("Unable to load applications. Please check database access.");
      } finally {
        setLoading(false);
      }
    }

    loadApplications();
  }, []);

  const total = applications.length;
  const pending = applications.filter(
    (item) => (item.status || "").toLowerCase() === "pending"
  ).length;
  const approved = applications.filter(
    (item) => (item.status || "").toLowerCase() === "approved"
  ).length;

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Internship Management
          </h1>
          <p className="text-gray-500 mt-2">
            Manage student internship applications.
          </p>
        </div>

        <Link
          href="/admin/internships/applications"
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-5 py-3 rounded-lg"
        >
          View Applications
        </Link>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl shadow p-8">
          Loading internship information...
        </div>
      ) : (
        <>
          {error && (
            <div className="bg-red-50 text-red-700 rounded-lg p-4">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow p-6">
              <p className="text-gray-500">Total Applications</p>
              <h2 className="text-3xl font-bold mt-3">{total}</h2>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <p className="text-gray-500">Pending Applications</p>
              <h2 className="text-3xl font-bold mt-3">{pending}</h2>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <p className="text-gray-500">Approved Applications</p>
              <h2 className="text-3xl font-bold mt-3">{approved}</h2>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold mb-4">
              Internship Applications
            </h2>

            {applications.length === 0 ? (
              <p className="text-gray-500">
                No internship applications are currently available.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-4">Student</th>
                      <th className="p-4">Internship</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map((application) => (
                      <tr key={application.id} className="border-t">
                        <td className="p-4">
                          {application.studentName || "Not provided"}
                        </td>
                        <td className="p-4">
                          {application.internshipTitle || "Not provided"}
                        </td>
                        <td className="p-4">
                          {application.status || "Pending"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <Link
              href="/admin/internships/applications"
              className="inline-block mt-6 text-cyan-700 font-semibold hover:underline"
            >
              Manage all applications →
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
