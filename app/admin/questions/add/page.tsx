
"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import QuestionForm from "@/components/admin/QuestionForm";
import { addQuestion } from "@/lib/firestore/questionService";

function AddQuestionContent() {
  const router = useRouter();
  const params = useSearchParams();

  const courseId = params.get("courseId") || "";
  const lessonId = params.get("lessonId") || "";
  const quizId = params.get("quizId") || "";

  async function save(data: any) {
    if (!courseId || !lessonId || !quizId) {
      alert("Course, lesson or quiz information is missing.");
      return;
    }

    try {
      await addQuestion(courseId, lessonId, quizId, data);
      alert("Question added successfully.");
      router.back();
    } catch (error) {
      console.error("Unable to add question:", error);
      alert("Unable to save the question. Please try again.");
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">
        Add Question
      </h1>

      <QuestionForm onSubmit={save} />
    </div>
  );
}

export default function AddQuestionPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8">
          Loading question form...
        </div>
      }
    >
      <AddQuestionContent />
    </Suspense>
  );
}
