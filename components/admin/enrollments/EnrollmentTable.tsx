
"use client";

import Link from "next/link";
import { Enrollment } from "@/types/enrollment";

interface Props {
  enrollments: Enrollment[];
  selected: string[];
  setSelected: (ids: string[]) => void;
  onDelete: (id: string) => void;
}

export default function EnrollmentTable({
  enrollments,
  selected,
  setSelected,
  onDelete,
}: Props) {
  function toggleSelection(id: string) {
    setSelected(
      selected.includes(id)
        ? selected.filter((item) => item !== id)
        : [...selected, id]
    );
  }

  function toggleAll() {
    if (selected.length === enrollments.length) {
      setSelected([]);
    } else {
      setSelected(
        enrollments
          .map((item) => item.id)
          .filter((id): id is string => Boolean(id))
      );
    }
  }

  function statusColor(status: string) {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700";
      case "Completed":
        return "bg-blue-100 text-blue-700";
      case "Expired":
        return "bg-yellow-100 text-yellow-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  if (enrollments.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-10 text-center">
        <h3 className="text-lg font-semibold">
          No Enrollments Found
        </h3>
        <p className="text-gray-500 mt-2">
          Create a new enrollment or change your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4">
              <input
                type="checkbox"
                checked={
                  enrollments.length > 0 &&
                  enrollments.every(
                    (item) => item.id && selected.includes(item.id)
                  )
                }
                onChange={toggleAll}
                aria-label="Select all enrollments"
              />
            </th>
            <th className="p-4 text-left">Student</th>
            <th className="p-4 text-left">Course</th>
            <th className="p-4 text-center">Progress</th>
            <th className="p-4 text-center">Status</th>
            <th className="p-4 text-center">Payment</th>
            <th className="p-4 text-right">Amount Paid</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {enrollments.map((item) => (
            <tr key={item.id} className="border-t hover:bg-gray-50">
              <td className="p-4">
                <input
                  type="checkbox"
                  checked={item.id ? selected.includes(item.id) : false}
                  onChange={() => item.id && toggleSelection(item.id)}
                  aria-label={`Select ${item.studentName}`}
                />
              </td>

              <td className="p-4">
                <div className="font-semibold">
                  {item.studentName || "Unnamed Student"}
                </div>
                <div className="text-gray-500 text-xs">
                  {item.studentEmail}
                </div>
              </td>

              <td className="p-4">
                {item.courseTitle || "Untitled Course"}
              </td>

              <td className="p-4 text-center">
                <div className="font-semibold">
                  {item.progress ?? 0}%
                </div>
                <div className="w-20 h-2 bg-gray-200 rounded-full mx-auto mt-2 overflow-hidden">
                  <div
                    className="h-full bg-cyan-600 rounded-full"
                    style={{
                      width: `${Math.min(100, Math.max(0, item.progress ?? 0))}%`,
                    }}
                  />
                </div>
              </td>

              <td className="p-4 text-center">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor(item.status)}`}
                >
                  {item.status}
                </span>
              </td>

              <td className="p-4 text-center">
                {item.paymentStatus}
              </td>

              <td className="p-4 text-right">
                ₹{Number(item.amountPaid || 0).toLocaleString("en-IN")}
              </td>

              <td className="p-4">
                <div className="flex justify-center gap-3">
                  {item.id && (
                    <>
                      <Link
                        href={`/admin/enrollments/edit/${item.id}`}
                        className="text-blue-600 hover:underline"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => onDelete(item.id!)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
