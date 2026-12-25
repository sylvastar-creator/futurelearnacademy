"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getCourses,
  deleteCourse,
} from "@/lib/firestore/courseService";

export default function CoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadCourses() {
    try {
      const data = await getCourses();
      setCourses(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCourses();
  }, []);

  async function handleDelete(id: string) {
    const confirmDelete = confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) return;

    try {
      await deleteCourse(id);

      setCourses((prev) =>
        prev.filter((course) => course.id !== id)
      );

      alert("Course deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Unable to delete course.");
    }
  }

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
          Course Management
        </h1>

        <Link
          href="/admin/courses/add"
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-5 py-3 rounded-lg"
        >
          + Add New Course
        </Link>

      </div>

      {courses.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-8 text-center">
          No courses found.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {courses.map((course) => (

            <div
              key={course.id}
              className="bg-white rounded-xl shadow overflow-hidden"
            >

              <img
                src={
                  course.image ||
                  "https://placehold.co/600x300?text=Course"
                }
                alt={course.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-5">

                <h2 className="text-2xl font-bold">
                  {course.title}
                </h2>

                <p className="text-gray-500 mt-2">
                  {course.category}
                </p>

                <p className="mt-3 line-clamp-3">
                  {course.description}
                </p>

                <div className="mt-5 space-y-1">

                  <p>
                    <strong>Instructor:</strong>{" "}
                    {course.instructor}
                  </p>

                  <p>
                    <strong>Duration:</strong>{" "}
                    {course.duration}
                  </p>

                  <p>
                    <strong>Lessons:</strong>{" "}
                    {course.lessons}
                  </p>

                  <p className="text-cyan-700 text-xl font-bold">
                    ₹{course.price}
                  </p>

                </div>

                <div className="flex gap-3 mt-6">

                  <Link
                    href={`/admin/courses/edit/${course.id}`}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-center"
                  >
                    ✏️ Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(course.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded"
                  >
                    🗑 Delete
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}