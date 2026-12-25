"use client";

import Link from "next/link";

export default function QuestionTable({
  questions,
  examId,
  onDelete,
}: any) {
  return (
    <table className="w-full bg-white rounded-xl shadow">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-4">Question</th>
          <th>Marks</th>
          <th>Answer</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {questions.map((q: any) => (
          <tr key={q.id}>
            <td className="p-4">
              {q.question}
            </td>

            <td>{q.marks}</td>

            <td>{q.answer + 1}</td>

            <td className="space-x-3">

              <Link
                href={`/admin/exams/${examId}/questions/edit/${q.id}`}
                className="text-blue-600"
              >
                Edit
              </Link>

              <button
                onClick={() =>
                  onDelete(q.id)
                }
                className="text-red-600"
              >
                Delete
              </button>

            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}