"use client";

export default function EnrollmentImport() {

  return (

    <div className="bg-white rounded-xl shadow-lg p-8">

      <h2 className="text-2xl font-bold">

        Import Enrollments

      </h2>

      <p className="mt-3 text-gray-500">

        Upload Excel or CSV File

      </p>

      <input
        type="file"
        className="mt-6 border p-3 rounded-lg w-full"
      />

      <button
        className="mt-6 bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg"
      >

        Import

      </button>

    </div>

  );

}