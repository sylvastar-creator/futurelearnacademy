"use client";

import Link from "next/link";

interface Props {
  courseId: string;
  sections: any[];
  onDelete: (id: string) => void;
}

export default function CourseSectionTable({
  courseId,
  sections,
  onDelete,
}: Props) {
  return (
    <table className="w-full bg-white shadow rounded-xl">

      <thead className="bg-gray-100">

        <tr>

          <th className="p-4 text-left">Order</th>

          <th>Title</th>

          <th>Description</th>

          <th>Preview</th>

          <th>Actions</th>

        </tr>

      </thead>

      <tbody>

        {sections.map((section) => (

          <tr
            key={section.id}
            className="border-t"
          >

            <td className="p-4">
              {section.order}
            </td>

            <td>
              {section.title}
            </td>

            <td>
              {section.description}
            </td>

            <td>

              {section.freePreview
                ? "Yes"
                : "No"}

            </td>

            <td className="space-x-3">

              <Link
                href={`/admin/courses/${courseId}/sections/edit/${section.id}`}
                className="text-blue-600"
              >
                Edit
              </Link>

              <button
                onClick={() => onDelete(section.id)}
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