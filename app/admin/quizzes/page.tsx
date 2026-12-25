"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getQuizzes, deleteQuiz } from "@/lib/firestore/quizService";

export default function AdminQuizzesPage() {
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadQuizzes() {
    const data = await getQuizzes();
    setQuizzes(data);
    setLoading(false);
  }

  useEffect(() => {
    loadQuizzes();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this quiz?")) return;

    await deleteQuiz(id);
    loadQuizzes();
  }

  if (loading) {
    return (
      <div className="p-10 text-xl">
        Loading Quizzes...
      </div>
    );
  }

  return (
    <div className="p-10">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Quiz Management
        </h1>

        <Link
          href="/admin/quizzes/add"
          className="bg-cyan-600 text-white px-5 py-3 rounded-lg"
        >
          + Add Quiz
        </Link>

      </div>

      <table className="w-full bg-white shadow rounded-lg">

        <thead className="bg-gray-100">

          <tr>

            <th className="p-4 text-left">Title</th>

            <th>Duration</th>

            <th>Total</th>

            <th>Pass</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {quizzes.map((quiz) => (

            <tr
              key={quiz.id}
              className="border-t"
            >

              <td className="p-4">
                {quiz.title}
              </td>

              <td>{quiz.duration} min</td>

              <td>{quiz.totalMarks}</td>

              <td>{quiz.passingMarks}</td>

              <td className="space-x-2">

                <Link
                  href={`/admin/quizzes/${quiz.id}`}
                  className="text-blue-600"
                >
                  Questions
                </Link>

                <Link
                  href={`/admin/quizzes/edit/${quiz.id}`}
                  className="text-green-600"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(quiz.id)}
                  className="text-red-600"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}