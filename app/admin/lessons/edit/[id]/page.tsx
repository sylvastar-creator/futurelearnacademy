"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getLesson, updateLesson } from "@/lib/firestore/courseLessonService";

interface LessonForm {
  title: string;
  description: string;
  videoUrl: string;
  pdfUrl: string;
  duration: number;
  order: number;
  freePreview: boolean;
  published: boolean;
}

const emptyForm: LessonForm = {
  title: "",
  description: "",
  videoUrl: "",
  pdfUrl: "",
  duration: 0,
  order: 1,
  freePreview: false,
  published: false,
};

export default function EditLessonPage() {
  const params = useParams<{ id: string }>();
  const lessonId = params.id;
  const router = useRouter();

  const [form, setForm] = useState<LessonForm>(emptyForm);
  const [courseId, setCourseId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadLesson() {
      try {
        const lesson = await getLesson(lessonId);
        if (!lesson) {
          if (active) setError("Lesson not found.");
          return;
        }

        if (active) {
          setCourseId(String(lesson.courseId || ""));
          setForm({
            title: lesson.title || "",
            description: lesson.description || "",
            videoUrl: lesson.videoUrl || "",
            pdfUrl: lesson.pdfUrl || "",
            duration: Number(lesson.duration || 0),
            order: Number(lesson.order || 1),
            freePreview: Boolean(lesson.freePreview),
            published: Boolean(lesson.published),
          });
        }
      } catch (err) {
        console.error("Load lesson failed:", err);
        if (active) setError("Unable to load this lesson. Check database access.");
      } finally {
        if (active) setLoading(false);
      }
    }

    if (lessonId) void loadLesson();
    else setLoading(false);

    return () => { active = false; };
  }, [lessonId]);

  function update<K extends keyof LessonForm>(key: K, value: LessonForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (!form.title.trim()) throw new Error("Please enter a lesson title.");
      await updateLesson(lessonId, form);
      if (courseId) router.push(`/admin/courses/${courseId}`);
      else router.push("/admin/courses");
      router.refresh();
    } catch (err) {
      console.error("Update lesson failed:", err);
      setError(err instanceof Error ? err.message : "Unable to update lesson.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="p-8">Loading lesson...</div>;

  if (error && !form.title) {
    return <div className="m-6 rounded-lg bg-red-50 p-5 text-red-700">{error}</div>;
  }

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6 md:p-8">
      <div>
        <h1 className="text-3xl font-bold">Edit Lesson</h1>
        <p className="mt-2 text-gray-500">Update lesson content and publishing settings.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl bg-white p-6 shadow">
        <div>
          <label className="mb-2 block font-medium">Lesson title</label>
          <input required value={form.title} onChange={(e) => update("title", e.target.value)}
            className="w-full rounded-lg border p-3" />
        </div>
        <div>
          <label className="mb-2 block font-medium">Description</label>
          <textarea rows={4} value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className="w-full rounded-lg border p-3" />
        </div>
        <div>
          <label className="mb-2 block font-medium">Video URL</label>
          <input type="url" value={form.videoUrl} onChange={(e) => update("videoUrl", e.target.value)}
            className="w-full rounded-lg border p-3" />
        </div>
        <div>
          <label className="mb-2 block font-medium">PDF / resource URL</label>
          <input type="url" value={form.pdfUrl} onChange={(e) => update("pdfUrl", e.target.value)}
            className="w-full rounded-lg border p-3" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block font-medium">Duration (minutes)</label>
            <input type="number" min={0} value={form.duration}
              onChange={(e) => update("duration", Number(e.target.value))}
              className="w-full rounded-lg border p-3" />
          </div>
          <div>
            <label className="mb-2 block font-medium">Display order</label>
            <input type="number" min={1} value={form.order}
              onChange={(e) => update("order", Number(e.target.value))}
              className="w-full rounded-lg border p-3" />
          </div>
        </div>
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.freePreview}
              onChange={(e) => update("freePreview", e.target.checked)} />
            Free preview
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.published}
              onChange={(e) => update("published", e.target.checked)} />
            Published
          </label>
        </div>

        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}

        <div className="flex justify-end gap-3 border-t pt-5">
          <button type="button" onClick={() => router.back()} disabled={saving}
            className="rounded-lg border px-5 py-3">Cancel</button>
          <button type="submit" disabled={saving}
            className="rounded-lg bg-cyan-600 px-6 py-3 font-medium text-white disabled:opacity-50">
            {saving ? "Updating..." : "Update Lesson"}
          </button>
        </div>
      </form>
    </main>
  );
}
