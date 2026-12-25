"use client";

import Image from "next/image";
import { Student } from "@/types/student";

interface Props {
  students: Student[];
  onView?: (student: Student) => void;
  onEdit?: (student: Student) => void;
  onDelete?: (student: Student) => void;
  onBlock?: (student: Student) => void;
  onActivate?: (student: Student) => void;
  onReport?: (student: Student) => void;
  onActivity?: (student: Student) => void;
}

export default function StudentTable({
  students,
  onView,
  onEdit,
  onDelete,
  onBlock,
  onActivate,
  onReport,
  onActivity,
}: Props) {

  return (

    <div className="bg-white rounded-xl shadow-lg overflow-hidden">

      <table className="min-w-full">

        <thead className="bg-cyan-700 text-white">

          <tr>

            <th className="p-4">Photo</th>

            <th>Admission No</th>

            <th>Name</th>

            <th>Email</th>

            <th>Courses</th>

            <th>Certificates</th>

            <th>Hours</th>

            <th>Status</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {students.map((student) => (

            <tr
              key={student.uid}
              className="border-b hover:bg-gray-50"
            >

              <td className="p-3">

                <div className="relative w-12 h-12 rounded-full overflow-hidden">

                  {student.photo ? (

                    <Image
                      src={student.photo}
                      alt={student.fullName}
                      fill
                      className="object-cover"
                    />

                  ) : (

                    <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">

                      {student.fullName.charAt(0)}

                    </div>

                  )}

                </div>

              </td>

              <td>{student.admissionNo}</td>

              <td>{student.fullName}</td>

              <td>{student.email}</td>

              <td className="text-center">{student.enrolledCourses}</td>

              <td className="text-center">{student.certificates}</td>

              <td className="text-center">{student.totalLearningHours}</td>

              <td>

                <span
                  className={`px-3 py-1 rounded-full text-white ${
                    student.status === "Active"
                      ? "bg-green-600"
                      : student.status === "Blocked"
                      ? "bg-red-600"
                      : "bg-yellow-500"
                  }`}
                >
                  {student.status}
                </span>

              </td>

              <td>

                <div className="flex gap-2 flex-wrap">

                  <button
                    onClick={() => onView?.(student)}
                    className="bg-cyan-600 text-white px-3 py-1 rounded"
                  >
                    View
                  </button>

                  <button
                    onClick={() => onEdit?.(student)}
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete?.(student)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>

                  {student.status === "Blocked" ? (
                    <button
                      onClick={() => onActivate?.(student)}
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Activate
                    </button>
                  ) : (
                    <button
                      onClick={() => onBlock?.(student)}
                      className="bg-yellow-600 text-white px-3 py-1 rounded"
                    >
                      Block
                    </button>
                  )}

                  <button
                    onClick={() => onReport?.(student)}
                    className="bg-purple-600 text-white px-3 py-1 rounded"
                  >
                    Report
                  </button>

                  <button
                    onClick={() => onActivity?.(student)}
                    className="bg-gray-700 text-white px-3 py-1 rounded"
                  >
                    Activity
                  </button>

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}