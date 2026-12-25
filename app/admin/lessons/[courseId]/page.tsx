"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import {
  getLessons,
  deleteLesson,
} from "@/lib/firestore/lessonService";

export default function CourseLessonsPage() {
  const { courseId } = useParams();

  const [lessons, setLessons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadLessons() {
    try {
      const data = await getLessons(courseId as string);
      setLessons(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLessons();
  }, [courseId]);

  async function handleDelete(id: string) {
    if (!confirm("Delete this lesson?")) return;

    await deleteLesson(courseId as string, id);

    loadLessons();
  }

  if (loading) {
    return (
      <div className="text-center py-20 text-2xl">
        Loading Lessons...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Lesson Management
        </h1>

        <Link
          href={`/admin/lessons/${courseId}/add`}
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-5 py-3 rounded-lg"
        >
          + Add Lesson
        </Link>
      </div>

      {lessons.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow">
          <p>No lessons available yet.</p>
        </div>
      ) : (
        <div className="space-y-5">

          {lessons.map((lesson) => (

            <div
              key={lesson.id}
              className="bg-white shadow rounded-xl p-6 flex justify-between items-center"
            >
              <div>

                <h2 className="text-2xl font-bold">
                  {lesson.order}. {lesson.title}
                </h2>

                <p className="text-gray-500 mt-2">
                  {lesson.description}
                </p>

                <p className="mt-2">
                  ⏱ {lesson.duration}
                </p>

              </div>

              <div className="flex gap-3">

                <Link
                  href={`/admin/lessons/${courseId}/edit/${lesson.id}`}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(lesson.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}