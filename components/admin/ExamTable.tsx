"use client";

import Link from "next/link";

export default function ExamTable({
  exams,
  onDelete,
}: any) {
  return (
    <table className="w-full bg-white rounded-xl shadow">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-4">Title</th>
          <th>Course</th>
          <th>Duration</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {exams.map((exam: any) => (
          <tr key={exam.id} className="border-t">
            <td className="p-4">{exam.title}</td>
            <td>{exam.courseId}</td>
            <td>{exam.duration} mins</td>
            <td>
              {exam.active ? "Published" : "Draft"}
            </td>
            <td className="space-x-4">

  <Link
    href={`/admin/exams/${exam.id}/questions`}
    className="text-green-600"
  >
    Questions
  </Link>

  <Link
    href={`/admin/exams/edit/${exam.id}`}
    className="text-blue-600"
  >
    Edit
  </Link>

  <button
    onClick={() => onDelete(exam.id)}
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