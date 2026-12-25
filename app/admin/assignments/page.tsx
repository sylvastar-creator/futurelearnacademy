"use client";

import Link from "next/link";
import { getCourses } from "@/lib/firestore/courseService";
import { useEffect, useState } from "react";

export default function AssignmentsHome() {
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      setCourses(await getCourses());
    }

    load();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Assignment Manager
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {courses.map(course => (

          <Link
            key={course.id}
            href={`/admin/assignments/${course.id}`}
            className="bg-white shadow rounded-xl p-6 hover:shadow-xl"
          >

            <h2 className="font-bold text-xl">

              {course.title}

            </h2>

            <p className="text-gray-500 mt-3">

              Manage Assignments

            </p>

          </Link>

        ))}

      </div>

    </div>
  );
}