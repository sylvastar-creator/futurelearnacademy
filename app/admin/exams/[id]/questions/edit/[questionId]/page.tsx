"use client";

import { useEffect, useState } from "react";

import { useParams, useRouter } from "next/navigation";

import QuestionForm from "@/components/admin/QuestionForm";

import { uploadQuestionImage } from "@/lib/firebaseStorage";

import {

  getQuestion,

  updateQuestion,

} from "@/lib/firestore/questionService";

export default function EditQuestionPage() {

  const params = useParams();

  const router = useRouter();

  const examId = params.examId as string;

  const questionId = params.questionId as string;

  const [question, setQuestion] = useState<any>(null);

  const [uploading, setUploading] = useState(false);

  useEffect(() => {

    load();

  }, []);

  async function load() {

    const data = await getQuestion(questionId);

    setQuestion(data);

  }

  async function save(data: any) {

    await updateQuestion(questionId, {

      ...data,

      examId,

    });

    router.push(`/admin/exams/${examId}/questions`);

  }

     async function uploadImage(
  e: React.ChangeEvent<HTMLInputElement>
) {
  const file = e.target.files?.[0];

  if (!file) return;

  setUploading(true);

  const url = await uploadQuestionImage(file);

  setQuestion({
    ...question,
    image: url,
  });

  setUploading(false);
}

  if (!question)

    return <div className="p-8">Loading...</div>;

  return (
    

    <div>

      <h1 className="text-3xl font-bold mb-8">

        Edit Question

      </h1>

      <QuestionForm

        initialData={question}

        onSubmit={save}

      />

    </div>

  );

}