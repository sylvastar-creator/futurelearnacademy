"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import {
  getQuestions,
  deleteQuestion,
} from "@/lib/firestore/questionService";

export default function QuestionBankPage() {
  const { id } = useParams();

  const [questions, setQuestions] = useState<any[]>([]);

  async function loadQuestions() {
    const data = await getQuestions(id as string);
    setQuestions(data);
  }

  useEffect(() => {
    loadQuestions();
  }, []);

  async function remove(questionId: string) {
    if (!confirm("Delete Question?")) return;

    await deleteQuestion(questionId);

    loadQuestions();
  }

  return (
    <div>

      <div className="flex justify-between mb-8">

        <h1 className="text-3xl font-bold">
          Question Bank
        </h1>

        <Link
          href={`/admin/exams/${id}/questions/add`}
          className="bg-cyan-600 text-white px-5 py-3 rounded"
        >
          + Add Question
        </Link>

      </div>

      <div className="bg-white rounded-xl shadow">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                Question
              </th>

              <th>
                Marks
              </th>

              <th>
                Difficulty
              </th>

              <th>
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {questions.map((q) => (

              <tr
                key={q.id}
                className="border-t"
              >

                <td className="p-4">

<div className="font-medium">

{q.question}

</div>

{q.image && (

<img

src={q.image}

className="mt-2 h-20 rounded"

/>

)}

<div className="text-sm text-gray-500 mt-2">

Correct Answer :

{q.correctAnswer}

</div>

</td>

                <td className="text-center">
                  {q.marks}
                </td>

                <td className="text-center">
                  {q.difficulty}
                </td>

                <td>

                  <div className="flex gap-4 justify-center">

                    <Link
                      href={`/admin/exams/${id}/questions/edit/${q.id}`}
                      className="text-blue-600"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => remove(q.id)}
                      className="text-red-600"
                    >
                      Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}