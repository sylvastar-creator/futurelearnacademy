"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";

import { getMyCourses } from "@/lib/firestore/enrollmentService";
import {
  getCompletedLessons,
  getResumeLesson,
} from "@/lib/firestore/progressService";

import { getLessons } from "@/lib/firestore/lessonService";

export default function ContinueLearning() {
  const [course, setCourse] = useState<any>(null);
  const [resumeLesson, setResumeLesson] = useState<any>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const user = auth.currentUser;

    if (!user) return;

    const courses = await getMyCourses(user.uid);

    if (!courses.length) return;

    const selectedCourse = courses[0];

    setCourse(selectedCourse);

    const lessons = await getLessons(selectedCourse.id);

    const completed = await getCompletedLessons(
      user.uid,
      selectedCourse.id
    );

    const resumeId = await getResumeLesson(
      user.uid,
      selectedCourse.id
    );

    const lesson =
      lessons.find((l: any) => l.id === resumeId) ||
      lessons[0];

    setResumeLesson(lesson);

    if (lessons.length) {
      setProgress(
        Math.round(
          (completed.length / lessons.length) * 100
        )
      );
    }
  }

  if (!course) {
    return (
      <div className="bg-white rounded-xl shadow p-8">
        No enrolled courses.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">

      <h2 className="text-2xl font-bold">
        Continue Learning
      </h2>

      <p className="mt-4 text-xl font-semibold">
        {course.title}
      </p>

      <p className="text-gray-500 mt-2">
        Current Lesson:
        {" "}
        {resumeLesson?.title}
      </p>

      <div className="mt-6">

        <div className="w-full h-4 rounded-full bg-gray-200">

          <div
            className="h-4 rounded-full bg-cyan-600"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

        <p className="mt-2 text-gray-600">
          {progress}% Completed
        </p>

      </div>

      <Link
        href={`/learn/${course.id}`}
      >

        <button className="mt-6 px-6 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white">

          Continue Learning →

        </button>

      </Link>

    </div>
  );
}