"use client";

export default function EnrollmentExport() {

  return (

    <div className="bg-white rounded-xl shadow-lg p-8">

      <h2 className="text-2xl font-bold">

        Export Enrollments

      </h2>

      <div className="flex gap-4 mt-8">

        <button className="bg-green-600 text-white px-6 py-3 rounded-lg">

          Export Excel

        </button>

        <button className="bg-red-600 text-white px-6 py-3 rounded-lg">

          Export PDF

        </button>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">

          Export CSV

        </button>

      </div>

    </div>

  );

}