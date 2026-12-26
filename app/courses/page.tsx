"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCourses() {
      try {
        const response = await fetch("/api/courses", { cache: "no-store" });
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.error || "Unable to load courses.");
        }

        if (active) setCourses(result.courses || []);
      } catch (err) {
        console.error("Course catalogue error:", err);
        if (active) setError("Courses could not be loaded. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCourses();
    return () => { active = false; };
  }, []);

  if (loading) {
    return <div className="py-20 text-center text-xl">Loading courses...</div>;
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-3 text-4xl font-bold">Explore Our Courses</h1>
      <p className="mb-10 text-gray-600">
        Discover courses and continue your learning journey with Future Learn Academy.
      </p>

      {error && (
        <div role="alert" className="rounded-lg bg-red-50 p-5 text-red-700">
          {error}
        </div>
      )}

      {!error && courses.length === 0 && (
        <div className="rounded-xl bg-gray-50 p-10 text-center">
          <h2 className="text-xl font-semibold">No published courses available</h2>
          <p className="mt-2 text-gray-600">
            Please check again soon.
          </p>
        </div>
      )}

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <article key={course.id} className="overflow-hidden rounded-xl bg-white shadow-lg">
            {course.image || course.thumbnail ? (
              <img
                src={course.image || course.thumbnail}
                alt={course.title || "Course"}
                className="h-52 w-full object-cover"
              />
            ) : (
              <div className="flex h-52 items-center justify-center bg-gradient-to-br from-cyan-700 to-blue-900 text-3xl font-bold text-white">
                Future Learn Academy
              </div>
            )}

            <div className="p-6">
              <h2 className="mb-3 text-2xl font-bold">
                {course.title || "Untitled Course"}
              </h2>
              <p className="mb-4 line-clamp-3 text-gray-600">
                {course.description || "Explore this course and develop new skills."}
              </p>
              {course.instructor && (
                <p className="text-sm text-gray-600">
                  Instructor: {course.instructor}
                </p>
              )}
              {course.duration && (
                <p className="mt-1 text-sm text-gray-600">
                  Duration: {course.duration}
                </p>
              )}
              <p className="mt-4 text-lg font-bold text-cyan-700">
                Special student offer: Free
              </p>
              <Link
                href={`/course/${course.id}`}
                className="mt-5 block rounded-lg bg-cyan-600 px-5 py-3 text-center font-semibold text-white hover:bg-cyan-700"
              >
                View Course
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
