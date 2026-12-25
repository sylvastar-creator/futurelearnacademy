"use client";

import Link from "next/link";

interface Props {
  categories: any[];
  onDelete: (id: string) => void;
}

export default function CourseCategoryTable({
  categories,
  onDelete,
}: Props) {
  return (
    <table className="w-full bg-white shadow rounded-xl">

      <thead className="bg-gray-100">

        <tr>

          <th className="p-4 text-left">Name</th>

          <th>Description</th>

          <th>Parent</th>

          <th>Status</th>

          <th>Actions</th>

        </tr>

      </thead>

      <tbody>

        {categories.map((cat) => (

          <tr
            key={cat.id}
            className="border-t"
          >

            <td className="p-4">{cat.name}</td>

            <td>{cat.description}</td>

            <td>{cat.parentCategory}</td>

            <td>

              {cat.active
                ? "Active"
                : "Inactive"}

            </td>

            <td className="space-x-3">

              <Link
                href={`/admin/course-categories/edit/${cat.id}`}
                className="text-blue-600"
              >
                Edit
              </Link>

              <button
                onClick={() =>
                  onDelete(cat.id)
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