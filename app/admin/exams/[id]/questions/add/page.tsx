
"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createQuestion } from "@/lib/firestore/questionService";
import { uploadQuestionImage } from "@/lib/firebaseStorage";

export default function AddQuestionPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const [question, setQuestion] = useState({
    examId: id,
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "A" as "A" | "B" | "C" | "D",
    marks: 1,
    difficulty: "Easy" as "Easy" | "Medium" | "Hard",
    image: "",
    explanation: "",
  });

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  async function uploadImage(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must not exceed 5 MB.");
      return;
    }

    try {
      setUploading(true);

      const url = await uploadQuestionImage(file);

      setQuestion((previous) => ({
        ...previous,
        image: url,
      }));
    } catch (error) {
      console.error("Image upload failed:", error);
      alert("Unable to upload image. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function save() {
    if (
      !question.question.trim() ||
      !question.optionA.trim() ||
      !question.optionB.trim() ||
      !question.optionC.trim() ||
      !question.optionD.trim()
    ) {
      alert("Please enter the question and all four options.");
      return;
    }

    if (question.marks <= 0) {
      alert("Marks must be greater than zero.");
      return;
    }

    if (uploading) {
      alert("Please wait until the image upload finishes.");
      return;
    }

    try {
      setSaving(true);

      await createQuestion(question);

      alert("Question Added Successfully");

      router.push(`/admin/exams/${id}/questions`);
    } catch (error) {
      console.error("Question saving failed:", error);
      alert("Unable to save question. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">

      <h1 className="text-3xl font-bold mb-8">
        Add Question
      </h1>

      <label className="font-medium mb-2 block">
        Question
      </label>

      <textarea
        rows={4}
        placeholder="Enter question"
        className="w-full border p-3 rounded mb-4"
        value={question.question}
        onChange={(e) =>
          setQuestion((previous) => ({
            ...previous,
            question: e.target.value,
          }))
        }
      />

      {(["A", "B", "C", "D"] as const).map((option) => (
        <div key={option}>
          <label className="font-medium mb-2 block">
            Option {option}
          </label>

          <input
            placeholder={`Enter Option ${option}`}
            className="w-full border p-3 rounded mb-4"
            value={question[`option${option}`]}
            onChange={(e) =>
              setQuestion((previous) => ({
                ...previous,
                [`option${option}`]: e.target.value,
              }))
            }
          />
        </div>
      ))}

      <label className="font-medium mb-2 block">
        Correct Answer
      </label>

      <select
        className="w-full border p-3 rounded mb-4"
        value={question.correctAnswer}
        onChange={(e) =>
          setQuestion((previous) => ({
            ...previous,
            correctAnswer: e.target.value as "A" | "B" | "C" | "D",
          }))
        }
      >
        <option value="A">Option A</option>
        <option value="B">Option B</option>
        <option value="C">Option C</option>
        <option value="D">Option D</option>
      </select>

      <label className="font-medium mb-2 block">
        Marks
      </label>

      <input
        type="number"
        min="1"
        className="w-full border p-3 rounded mb-4"
        value={question.marks}
        onChange={(e) =>
          setQuestion((previous) => ({
            ...previous,
            marks: Number(e.target.value),
          }))
        }
      />

      <label className="font-medium mb-2 block">
        Difficulty
      </label>

      <select
        className="w-full border p-3 rounded mb-4"
        value={question.difficulty}
        onChange={(e) =>
          setQuestion((previous) => ({
            ...previous,
            difficulty: e.target.value as "Easy" | "Medium" | "Hard",
          }))
        }
      >
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>

      <label className="font-medium mb-2 block">
        Question Image (Optional)
      </label>

      <input
        type="file"
        accept="image/*"
        disabled={uploading}
        onChange={uploadImage}
        className="w-full border p-3 rounded mb-4"
      />

      {uploading && (
        <div className="text-cyan-600 mb-4">
          Uploading image...
        </div>
      )}

      {question.image && (
        <img
          src={question.image}
          alt="Question preview"
          className="rounded-lg border max-h-80 mb-6"
        />
      )}

      <label className="font-medium mb-2 block">
        Explanation
      </label>

      <textarea
        rows={5}
        placeholder="Explain why the correct answer is right..."
        className="w-full border p-3 rounded mb-6"
        value={question.explanation}
        onChange={(e) =>
          setQuestion((previous) => ({
            ...previous,
            explanation: e.target.value,
          }))
        }
      />

      <button
        onClick={save}
        disabled={saving || uploading}
        className="bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg"
      >
        {saving ? "Saving..." : "Save Question"}
      </button>
    </div>
  );
}
