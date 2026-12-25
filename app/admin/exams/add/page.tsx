"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createExam } from "@/lib/firestore/examService";

export default function AddExamPage() {
  const router = useRouter();

  const [exam, setExam] = useState({
    title: "",
    description: "",
    courseId: "",
    duration: 60,
    totalMarks: 100,
    passMarks: 40,
    instructions: "",
    shuffleQuestions: false,
    showResultImmediately: true,
    totalQuestions: 0,
    published: false,
  });

  async function save() {
    try {
      if (!exam.title.trim() || !exam.courseId.trim()) {
        alert("Please enter the exam title and Course ID.");
        return;
      }

      await createExam(exam);

      alert("Exam Created");
      router.push("/admin/exams");
    } catch (error) {
      console.error("Error creating exam:", error);
      alert("Unable to create exam. Please try again.");
    }
  }

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-8">
      <h1 className="text-3xl font-bold mb-8">Create Exam</h1>

      <input
        placeholder="Exam Title"
        className="w-full border p-3 rounded mb-4"
        value={exam.title}
        onChange={(e) =>
          setExam({ ...exam, title: e.target.value })
        }
      />

      <textarea
        placeholder="Description"
        className="w-full border p-3 rounded mb-4"
        rows={4}
        value={exam.description}
        onChange={(e) =>
          setExam({ ...exam, description: e.target.value })
        }
      />

      <input
        placeholder="Course ID"
        className="w-full border p-3 rounded mb-4"
        value={exam.courseId}
        onChange={(e) =>
          setExam({ ...exam, courseId: e.target.value })
        }
      />

      <label className="block font-medium mb-2">Duration (minutes)</label>
      <input
        type="number"
        min={1}
        className="w-full border p-3 rounded mb-4"
        value={exam.duration}
        onChange={(e) =>
          setExam({ ...exam, duration: Number(e.target.value) })
        }
      />

      <label className="block font-medium mb-2">Total Marks</label>
      <input
        type="number"
        min={1}
        className="w-full border p-3 rounded mb-4"
        value={exam.totalMarks}
        onChange={(e) =>
          setExam({ ...exam, totalMarks: Number(e.target.value) })
        }
      />

      <label className="block font-medium mb-2">Passing Marks</label>
      <input
        type="number"
        min={0}
        className="w-full border p-3 rounded mb-4"
        value={exam.passMarks}
        onChange={(e) =>
          setExam({ ...exam, passMarks: Number(e.target.value) })
        }
      />

      <textarea
        placeholder="Exam Instructions"
        className="w-full border p-3 rounded mb-4"
        rows={3}
        value={exam.instructions}
        onChange={(e) =>
          setExam({ ...exam, instructions: e.target.value })
        }
      />

      <label className="flex items-center gap-2 mb-3">
        <input
          type="checkbox"
          checked={exam.shuffleQuestions}
          onChange={(e) =>
            setExam({ ...exam, shuffleQuestions: e.target.checked })
          }
        />
        Shuffle questions
      </label>

      <label className="flex items-center gap-2 mb-6">
        <input
          type="checkbox"
          checked={exam.showResultImmediately}
          onChange={(e) =>
            setExam({ ...exam, showResultImmediately: e.target.checked })
          }
        />
        Show result immediately
      </label>

      <button
        onClick={save}
        className="bg-cyan-600 text-white px-6 py-3 rounded-lg"
      >
        Save Exam
      </button>
    </div>
  );
}