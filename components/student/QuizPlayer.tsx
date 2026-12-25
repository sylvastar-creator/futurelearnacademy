"use client";

import { useState } from "react";
import { auth } from "@/lib/firebase";
import { saveQuizResult } from "@/lib/firestore/quizResultService";
import { addXP } from "@/lib/firestore/studentGamificationService";

export default function QuizPlayer({
  quiz,
}: {
  quiz: any;
}) {
  const [answers, setAnswers] = useState<any>({});
  const [score, setScore] = useState<number | null>(null);

  function choose(questionId: string, option: string) {
    setAnswers({
      ...answers,
      [questionId]: option,
    });
  }

  async function submitQuiz() {
    let marks = 0;

    quiz.questions.forEach((q: any) => {
      if (answers[q.id] === q.answer) {
        marks++;
      }
    });

    setScore(marks);

    const user = auth.currentUser;

    if (!user) return;

    await addXP(
  user.uid,
  marks * 10
);
  }

  return (
    <div className="space-y-8">

      {quiz.questions.map((q: any) => (

        <div
          key={q.id}
          className="bg-white rounded-lg shadow p-6"
        >
          <h2 className="font-bold mb-4">
            {q.question}
          </h2>

          {q.options.map((opt: string) => (

            <label
              key={opt}
              className="flex gap-2 mb-2"
            >
              <input
                type="radio"
                name={q.id}
                onChange={() =>
                  choose(q.id, opt)
                }
              />

              {opt}

            </label>

          ))}

        </div>

      ))}

      <button
        onClick={submitQuiz}
        className="bg-cyan-600 text-white px-8 py-3 rounded"
      >
        Submit Quiz
      </button>

      {score !== null && (

        <div className="bg-green-100 p-6 rounded">

          <h2 className="text-2xl font-bold">

            Score

          </h2>

          <p>

            {score} / {quiz.questions.length}

          </p>

          <p>

            {score >= quiz.passMarks
              ? "✅ Passed"
              : "❌ Failed"}

          </p>

        </div>

      )}

    </div>
  );
}