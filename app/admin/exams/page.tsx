"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getExams,
  deleteExam,
} from "@/lib/firestore/examService";

export default function ExamsPage() {
  const [exams, setExams] = useState<any[]>([]);

  async function loadExams() {
    const data = await getExams();
    setExams(data);
  }

  useEffect(() => {
    loadExams();
  }, []);

  async function remove(id: string) {
    if (!confirm("Delete Exam?")) return;

    await deleteExam(id);

    loadExams();
  }

  return (
    <div>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Exams
        </h1>

        <Link
          href="/admin/exams/add"
          className="bg-cyan-600 text-white px-5 py-3 rounded-lg"
        >
          + New Exam
        </Link>

      </div>

      <div className="bg-white rounded-xl shadow">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                Title
              </th>

              <th className="p-4">
                Duration
              </th>

              <th className="p-4">
                Questions
              </th>

              <th className="p-4">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {exams.map((exam) => (

              <tr
                key={exam.id}
                className="border-t"
              >

                <td className="p-4">

                  <div className="font-semibold">
                    {exam.title}
                  </div>

                  <div className="text-gray-500 text-sm">
                    {exam.description}
                  </div>

                </td>

                <td className="text-center">
                  {exam.duration} mins
                </td>

                <td className="text-center">
                  {exam.totalQuestions}
                </td>

                <td>

                  <div className="flex gap-3 justify-center">

                    <Link
                      href={`/admin/exams/edit/${exam.id}`}
                      className="text-blue-600"
                    >
                      Edit
                    </Link>

                    <Link
                      href={`/admin/exams/${exam.id}/questions`}
                      className="text-green-600"
                    >
                      Questions
                    </Link>

                    <button
                      onClick={() => remove(exam.id)}
                      className="text-red-600"
                    >
                      Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}