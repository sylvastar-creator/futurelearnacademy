"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import ImportQuestions from "@/components/admin/ImportQuestions";
import ExportQuestions from "@/components/admin/ExportQuestions";

import { downloadQuestionTemplate } from "@/lib/excel/questionTemplate";
import { getQuestionBank } from "@/lib/firestore/questionBankService";

export default function QuestionBankPage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await getQuestionBank();
    setQuestions(data);
  }

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      const matchSearch =
        q.question?.toLowerCase().includes(search.toLowerCase()) ||
        q.chapter?.toLowerCase().includes(search.toLowerCase()) ||
        q.topic?.toLowerCase().includes(search.toLowerCase());

      const matchSubject =
        subject === "" || q.subject === subject;

      const matchDifficulty =
        difficulty === "" || q.difficulty === difficulty;

      return (
        matchSearch &&
        matchSubject &&
        matchDifficulty
      );
    });
  }, [questions, search, subject, difficulty]);

  const subjects = [
    ...new Set(
      questions
        .map((q) => q.subject)
        .filter(Boolean)
    ),
  ];

  function toggle(id: string) {
    if (selected.includes(id)) {
      setSelected(
        selected.filter((x) => x !== id)
      );
    } else {
      setSelected([...selected, id]);
    }
  }

  return (
    <div>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Question Bank
        </h1>

        <div className="flex gap-3">

          <button
            onClick={downloadQuestionTemplate}
            className="bg-yellow-500 text-white px-5 py-3 rounded-lg"
          >
            Download Template
          </button>

          <ImportQuestions />

          <ExportQuestions
            questions={filtered}
          />

          <Link
            href="/admin/question-bank/add"
            className="bg-cyan-600 text-white px-5 py-3 rounded-lg"
          >
            Add Question
          </Link>

        </div>

      </div>

      <div className="bg-white rounded-xl shadow p-6 mb-8">

        <div className="grid md:grid-cols-3 gap-4">

          <input
            className="border rounded p-3"
            placeholder="Search..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <select
            className="border rounded p-3"
            value={subject}
            onChange={(e) =>
              setSubject(e.target.value)
            }
          >
            <option value="">
              All Subjects
            </option>

            {subjects.map((s: any) => (
              <option
                key={s}
                value={s}
              >
                {s}
              </option>
            ))}

          </select>

          <select
            className="border rounded p-3"
            value={difficulty}
            onChange={(e) =>
              setDifficulty(e.target.value)
            }
          >
            <option value="">
              All Difficulty
            </option>

            <option value="Easy">
              Easy
            </option>

            <option value="Medium">
              Medium
            </option>

            <option value="Hard">
              Hard
            </option>

          </select>

        </div>

      </div>

      <div className="mb-6">

        <button
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Add Selected to Exam ({selected.length})
        </button>

      </div>

      <div className="space-y-4">

        {filtered.map((q) => (

          <div
            key={q.id}
            className="bg-white rounded-xl shadow p-6 flex gap-4"
          >

            <input
              type="checkbox"
              checked={selected.includes(q.id)}
              onChange={() => toggle(q.id)}
            />

            <div className="flex-1">

              <h2 className="font-bold">
                {q.question}
              </h2>

              <div className="flex gap-3 mt-3">

                <span className="bg-blue-100 px-3 py-1 rounded">
                  {q.subject}
                </span>

                <span className="bg-green-100 px-3 py-1 rounded">
                  {q.chapter}
                </span>

                <span className="bg-yellow-100 px-3 py-1 rounded">
                  {q.difficulty}
                </span>

              </div>

            </div>

            <Link
              href={`/admin/question-bank/edit/${q.id}`}
              className="bg-blue-600 text-white px-4 py-2 rounded h-fit"
            >
              Edit
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}