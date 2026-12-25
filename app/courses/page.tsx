"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCourses } from "@/lib/firestore/courseService";

export default function CoursesPage() {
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
    <div className="max-w-7xl mx-auto py-10 px-6">

      <h1 className="text-4xl font-bold mb-10">
        My Courses
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {courses.map((course) => (

          <div
            key={course.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >

            <img
              src={course.image}
              alt={course.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-5">

              <h2 className="text-2xl font-bold mb-2">
                {course.title}
              </h2>

              <p className="text-gray-600 mb-4">
                {course.description}
              </p>

              <p>
                <strong>Instructor:</strong> {course.instructor}
              </p>

              <p>
                <strong>Duration:</strong> {course.duration}
              </p>

              <p>
                <strong>Lessons:</strong> {course.lessons}
              </p>

              <p className="text-cyan-600 font-bold text-xl mt-3">
                ₹{course.price}
              </p>

              <Link href={`/course/${course.id}`}>
                <button className="w-full mt-5 bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-lg">
                  Continue Learning
                </button>
              </Link>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}