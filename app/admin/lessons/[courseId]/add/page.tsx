"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { addLesson } from "@/lib/firestore/lessonService";

export default function AddLessonPage() {
  const { courseId } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [lesson, setLesson] = useState({
    title: "",
    description: "",
    videoUrl: "",
    pdfUrl: "",
    duration: "",
    order: "",
    freePreview: false,
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value, type } = e.target;

    setLesson({
      ...lesson,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);

      await addLesson(courseId as string, {
        ...lesson,
        order: Number(lesson.order),
      });

      alert("Lesson Added Successfully!");

      router.push(`/admin/lessons/${courseId}`);
    } catch (err) {
      console.error(err);
      alert("Unable to add lesson.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto bg-white shadow rounded-xl p-8">

      <h1 className="text-4xl font-bold mb-8">
        Add Lesson
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >

        <input
          name="title"
          placeholder="Lesson Title"
          value={lesson.title}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />

        <textarea
          name="description"
          placeholder="Lesson Description"
          value={lesson.description}
          onChange={handleChange}
          className="w-full border rounded-lg p-3 h-32"
        />

        <input
          name="videoUrl"
          placeholder="YouTube / Vimeo URL"
          value={lesson.videoUrl}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <input
          name="pdfUrl"
          placeholder="PDF URL"
          value={lesson.pdfUrl}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <input
          name="duration"
          placeholder="Duration (Example: 15 min)"
          value={lesson.duration}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <input
          type="number"
          name="order"
          placeholder="Lesson Order"
          value={lesson.order}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="freePreview"
            checked={lesson.freePreview}
            onChange={handleChange}
          />
          Free Preview
        </label>

        <button
          type="submit"
          disabled={loading}
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg"
        >
          {loading ? "Saving..." : "Save Lesson"}
        </button>

      </form>

    </div>
  );
}