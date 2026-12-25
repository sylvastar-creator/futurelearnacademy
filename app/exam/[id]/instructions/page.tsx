"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function InstructionsPage() {
  const { id } = useParams();

  return (
    <div className="max-w-5xl mx-auto p-10">

      <div className="bg-white rounded-xl shadow p-10">

        <h1 className="text-4xl font-bold mb-8">
          Examination Instructions
        </h1>

        <ul className="list-disc pl-8 space-y-4 text-lg">

          <li>Read every question carefully.</li>

          <li>No negative marking unless mentioned.</li>

          <li>Do not refresh the browser.</li>

          <li>Do not close the tab.</li>

          <li>Your answers are automatically saved.</li>

          <li>Click Submit before leaving.</li>

        </ul>

        <Link
          href={`/exam/${id}`}
          className="inline-block mt-10 bg-cyan-600 text-white px-8 py-4 rounded-lg"
        >
          Start Exam
        </Link>

      </div>

    </div>
  );
}