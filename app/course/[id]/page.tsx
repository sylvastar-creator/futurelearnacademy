"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import EnrollButton from "@/components/student/EnrollButton";

export default function CoursePage() {
  const params = useParams();
  const id = params.id as string;

  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCourse() {
      try {
        const response = await fetch(`/api/courses/${encodeURIComponent(id)}`, {
          cache: "no-store",
        });
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.error || "Course not found.");
        }

        if (active) setCourse(result.course);
      } catch (err) {
        console.error("Course details error:", err);
        if (active) setError("Unable to load this course.");
      } finally {
        if (active) setLoading(false);
      }
    }

    if (id) loadCourse();
    return () => { active = false; };
  }, [id]);

  if (loading) {
    return <div className="py-20 text-center text-xl">Loading course...</div>;
  }

  if (!course) {
    return (
      <div className="py-20 text-center text-red-600">
        {error || "Course not found."}
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      {course.image || course.thumbnail ? (
        <img
          src={course.image || course.thumbnail}
          alt={course.title || "Course"}
          className="h-72 w-full rounded-xl object-cover md:h-[450px]"
        />
      ) : (
        <div className="flex h-72 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-700 to-blue-900 text-3xl font-bold text-white">
          Future Learn Academy
        </div>
      )}

      <h1 className="mt-8 text-4xl font-bold">{course.title}</h1>
      <p className="mt-5 text-lg text-gray-600">{course.description}</p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="font-bold">Instructor</h2>
          <p>{course.instructor || "Future Learn Academy"}</p>
        </div>
        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="font-bold">Duration</h2>
          <p>{course.duration || "Self-paced"}</p>
        </div>
        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="font-bold">Course price</h2>
          <p className="text-lg font-bold text-green-700">Free student offer</p>
          <p className="text-xs text-gray-500">
            Certificate, if requested, is a separate paid service.
          </p>
        </div>
      </div>

      <div className="mt-10 rounded-xl bg-cyan-50 p-8">
        <h2 className="mb-4 text-2xl font-bold">What You'll Learn</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Course fundamentals</li>
          <li>Practical learning activities</li>
          <li>Real-world applications</li>
        </ul>
      </div>

      <div className="mt-10">
        <EnrollButton courseId={course.id} />
      </div>
    </main>
  );
}
