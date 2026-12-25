"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import QuestionForm from "@/components/admin/QuestionForm";
import {
  getQuestion,
  updateQuestion,
} from "@/lib/firestore/questionService";

function EditQuestionContent() {
  const router = useRouter();
  const params = useParams<{ questionId: string }>();
  const search = useSearchParams();

  const questionId = params.questionId;
  const courseId = search.get("courseId") || "";
  const lessonId = search.get("lessonId") || "";
  const quizId = search.get("quizId") || "";

  const [question, setQuestion] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      if (!courseId || !lessonId || !quizId || !questionId) {
        setError("Course, lesson, quiz, or question information is missing.");
        setLoading(false);
        return;
      }

      try {
        const data = await getQuestion(courseId, lessonId, quizId, questionId);
        if (active) setQuestion(data);
      } catch (err) {
        console.error("Unable to load question:", err);
        if (active) setError("Unable to load this question.");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [courseId, lessonId, quizId, questionId]);

  async function save(data: any) {
    try {
      await updateQuestion(courseId, lessonId, quizId, questionId, data);
      router.back();
    } catch (err) {
      console.error("Unable to update question:", err);
      setError("Unable to save the question. Please try again.");
    }
  }

  if (loading) return <div className="p-8">Loading question...</div>;

  if (error || !question) {
    return (
      <div className="mx-auto max-w-3xl p-8">
        <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">
          {error || "Question not found."}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="mb-8 text-3xl font-bold">Edit Question</h1>
      <QuestionForm initialData={question} onSubmit={save} />
    </div>
  );
}

export default function EditQuestionPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading question editor...</div>}>
      <EditQuestionContent />
    </Suspense>
  );
}
