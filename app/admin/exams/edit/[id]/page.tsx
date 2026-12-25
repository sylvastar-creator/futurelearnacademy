"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import {
  getExam,
  updateExam,
} from "@/lib/firestore/examService";

export default function EditExamPage() {
  const { id } = useParams();

  const router = useRouter();

  const [exam, setExam] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const data = await getExam(id as string);

      setExam(data);
    }

    load();
  }, [id]);

  if (!exam) return <div>Loading...</div>;

  async function save() {
    await updateExam(id as string, exam);

    alert("Updated Successfully");

    router.push("/admin/exams");
  }

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-8">

      <h1 className="text-3xl font-bold mb-8">
        Edit Exam
      </h1>

      <input
        className="w-full border p-3 rounded mb-4"
        value={exam.title}
        onChange={(e) =>
          setExam({
            ...exam,
            title: e.target.value,
          })
        }
      />

      <textarea
        rows={4}
        className="w-full border p-3 rounded mb-4"
        value={exam.description}
        onChange={(e) =>
          setExam({
            ...exam,
            description: e.target.value,
          })
        }
      />

      <button
        onClick={save}
        className="bg-green-600 text-white px-6 py-3 rounded"
      >
        Update Exam
      </button>

    </div>
  );
}