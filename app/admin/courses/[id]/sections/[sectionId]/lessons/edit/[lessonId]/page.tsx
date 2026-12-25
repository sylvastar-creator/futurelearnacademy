"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import CourseLessonForm from "@/components/admin/CourseLessonForm";

import {
  getLesson,
  updateLesson,
} from "@/lib/firestore/courseLessonService";

export default function EditLessonPage() {

  const params = useParams();
  const router = useRouter();

  const courseId = params.id as string;
  const sectionId = params.sectionId as string;
  const lessonId = params.lessonId as string;

  const [lesson, setLesson] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const data = await getLesson(lessonId);
      setLesson(data);
    }

    load();
  }, [lessonId]);

  async function save(data: any) {
    await updateLesson(lessonId, data);

    router.push(
      `/admin/courses/${courseId}/sections/${sectionId}/lessons`
    );
  }

  if (!lesson) {
    return (
      <div className="p-8">
        Loading lesson...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-8">
        Edit Lesson
      </h1>

      <CourseLessonForm
        initialData={lesson}
        onSubmit={save}
      />

    </div>
  );
}