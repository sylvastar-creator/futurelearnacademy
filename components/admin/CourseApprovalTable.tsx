"use client";

import { useEffect, useMemo, useState } from "react";

import {
  getPendingCourses,
  approveCourse,
  rejectCourse,
} from "@/lib/firestore/courseWorkflowService";

import CourseStatusBadge from "./CourseStatusBadge";

interface Props {
  adminId: string;
}

export default function CourseApprovalTable({
  adminId,
}: Props) {
  const [courses, setCourses] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  async function loadCourses() {
    setLoading(true);

    const data = await getPendingCourses();

    setCourses(data);

    setLoading(false);
  }

  async function approve(item: any) {
    const ok = window.confirm(
      `Approve "${item.courseTitle}" ?`
    );

    if (!ok) return;

    await approveCourse(item.id, adminId);

    loadCourses();
  }

  async function reject(item: any) {
    const reason =
      prompt("Reason for rejection") || "";

    if (!reason) return;

    await rejectCourse(item.id, reason);

    loadCourses();
  }

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const s = search.toLowerCase();

      return (
        c.courseTitle
          ?.toLowerCase()
          .includes(s) ||
        c.instructorName
          ?.toLowerCase()
          .includes(s) ||
        c.category
          ?.toLowerCase()
          .includes(s)
      );
    });
  }, [courses, search]);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow p-6">
        Loading Pending Courses...
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">

          Pending Course Approval

        </h2>

        <input
          className="border rounded-lg px-4 py-2 w-80"
          placeholder="Search..."
          value={search}
          onChange={(e)=>
            setSearch(e.target.value)
          }
        />

      </div>

      <div className="overflow-auto">

        <table className="min-w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left p-3">

                Course

              </th>

              <th className="text-left p-3">

                Instructor

              </th>

              <th className="text-left p-3">

                Category

              </th>

              <th className="text-center p-3">

                Status

              </th>

              <th className="text-center p-3">

                Version

              </th>

              <th className="text-center p-3">

                Actions

              </th>

            </tr>

          </thead>

          <tbody>

            {filtered.length === 0 && (

              <tr>

                <td
                  colSpan={6}
                  className="text-center py-10 text-gray-500"
                >

                  No pending courses

                </td>

              </tr>

            )}

            {filtered.map((course)=> (

              <tr
                key={course.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-3">

                  <div>

                    <div className="font-semibold">

                      {course.courseTitle}

                    </div>

                    <div className="text-sm text-gray-500">

                      {course.courseId}

                    </div>

                  </div>

                </td>

                <td className="p-3">

                  {course.instructorName}

                </td>

                <td className="p-3">

                  {course.category}

                </td>

                <td className="text-center">

                  <CourseStatusBadge
                    status={course.status}
                  />

                </td>

                <td className="text-center">

                  v{course.version}

                </td>

                <td>

                  <div className="flex gap-2 justify-center flex-wrap">

                    <button
                      onClick={()=>approve(course)}
                      className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
                    >

                      Approve

                    </button>

                    <button
                      onClick={()=>reject(course)}
                      className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                    >

                      Reject

                    </button>

                    <button
                      className="px-4 py-2 rounded-lg bg-cyan-600 text-white hover:bg-cyan-700"
                    >

                      Preview

                    </button>

                    <button
                      className="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-800"
                    >

                      History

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