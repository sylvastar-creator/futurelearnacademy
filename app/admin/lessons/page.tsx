"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCourses } from "@/lib/firestore/courseService";

export default function LessonsPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCourses() {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadCourses();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20 text-2xl">
        Loading Courses...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Lesson Management
        </h1>

      </div>

      {courses.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-8 text-center">
          No courses available.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {courses.map((course) => (

            <div
              key={course.id}
              className="bg-white rounded-xl shadow p-6"
            >

              <h2 className="text-2xl font-bold">
                {course.title}
              </h2>

              <p className="text-gray-500 mt-2">
                {course.category}
              </p>

              <p className="mt-3">
                {course.description}
              </p>

              <Link
                href={`/admin/lessons/${course.id}`}
                className="block mt-6 bg-cyan-600 hover:bg-cyan-700 text-white text-center py-3 rounded-lg"
              >
                Manage Lessons
              </Link>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}