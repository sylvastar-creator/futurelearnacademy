"use client";

import Link from "next/link";

export default function QuizCard({
  quiz,
  courseId,
  lessonId,
}: any) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold">
        {quiz.title}
      </h2>

      <p className="text-gray-500 mt-2">
        Pass Marks : {quiz.passMarks}
      </p>

      <p className="text-gray-500">
        Duration : {quiz.duration} Minutes
      </p>

      <div className="flex gap-4 mt-6">

        <Link
          href={`/admin/quizzes/edit/${quiz.id}?courseId=${courseId}&lessonId=${lessonId}`}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Edit
        </Link>

      </div>

    </div>
  );
}