"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addQuiz } from "@/lib/firestore/quizService";

export default function AddQuizPage() {
  const router = useRouter();

  const [quiz, setQuiz] = useState({
    title: "",
    courseId: "",
    duration: "",
    totalMarks: "",
    passingMarks: "",
  });

  async function saveQuiz() {
    await addQuiz(quiz);

    alert("Quiz Created");

    router.push("/admin/quizzes");
  }

  return (
    <div className="max-w-3xl mx-auto p-10">

      <h1 className="text-4xl font-bold mb-8">
        Add Quiz
      </h1>

      <div className="space-y-5">

        <input
          placeholder="Quiz Title"
          className="w-full border p-3 rounded"
          onChange={(e) =>
            setQuiz({ ...quiz, title: e.target.value })
          }
        />

        <input
          placeholder="Course ID"
          className="w-full border p-3 rounded"
          onChange={(e) =>
            setQuiz({
              ...quiz,
              courseId: e.target.value,
            })
          }
        />

        <input
          placeholder="Duration (Minutes)"
          className="w-full border p-3 rounded"
          onChange={(e) =>
            setQuiz({
              ...quiz,
              duration: e.target.value,
            })
          }
        />

        <input
          placeholder="Total Marks"
          className="w-full border p-3 rounded"
          onChange={(e) =>
            setQuiz({
              ...quiz,
              totalMarks: e.target.value,
            })
          }
        />

        <input
          placeholder="Passing Marks"
          className="w-full border p-3 rounded"
          onChange={(e) =>
            setQuiz({
              ...quiz,
              passingMarks: e.target.value,
            })
          }
        />

        <button
          onClick={saveQuiz}
          className="bg-cyan-600 text-white px-8 py-3 rounded"
        >
          Save Quiz
        </button>

      </div>

    </div>
  );
}