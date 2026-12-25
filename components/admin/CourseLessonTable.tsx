"use client";

import Link from "next/link";

interface Props {
  courseId: string;
  sectionId: string;
  lessons: any[];
  onDelete: (id: string) => void;
}

export default function CourseLessonTable({
  courseId,
  sectionId,
  lessons,
  onDelete,
}: Props) {
  return (
    <table className="w-full bg-white rounded-xl shadow">

      <thead className="bg-gray-100">

        <tr>

          <th className="p-4">Order</th>

          <th>Title</th>

          <th>Type</th>

          <th>Duration</th>

          <th>Preview</th>

          <th>Status</th>

          <th>Actions</th>

        </tr>

      </thead>

      <tbody>

        {lessons.map((lesson) => (

          <tr
            key={lesson.id}
            className="border-t"
          >

            <td className="p-4">
              {lesson.order}
            </td>

            <td>
              {lesson.title}
            </td>

            <td>
              {lesson.lessonType}
            </td>

            <td>
              {lesson.duration} min
            </td>

            <td>
              {lesson.freePreview ? "Yes" : "No"}
            </td>

            <td>
              {lesson.published ? "Published" : "Draft"}
            </td>

            <td className="space-x-3">

              <Link
                href={`/admin/courses/${courseId}/sections/${sectionId}/lessons/edit/${lesson.id}`}
                className="text-blue-600"
              >
                Edit
              </Link>

              <button
                onClick={() => onDelete(lesson.id)}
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