"use client";

import { useEffect, useState } from "react";
import { getApplications } from "@/lib/firestore/internshipService";

export default function InternshipApplicationsPage() {
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    loadApplications();
  }, []);

  async function loadApplications() {
    const data = await getApplications();
    setApplications(data);
  }

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-8">
        Internship Applications
      </h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">Student</th>

              <th className="p-4 text-left">Internship</th>

              <th className="p-4 text-left">Applied On</th>

              <th className="p-4 text-left">Status</th>

            </tr>

          </thead>

          <tbody>

            {applications.map((app) => (

              <tr key={app.id} className="border-t">

                <td className="p-4">
                  {app.studentName}
                </td>

                <td className="p-4">
                  {app.internshipTitle}
                </td>

                <td className="p-4">
                  {app.date}
                </td>

                <td className="p-4">

                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded">

                    {app.status}

                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}