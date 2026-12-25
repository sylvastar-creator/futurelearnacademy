"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createLesson } from "@/lib/firestore/courseLessonService";

function AddLessonContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const courseId = searchParams.get("courseId") || "";
  const sectionId = searchParams.get("sectionId") || "";

  const [form, setForm] = useState({
    title: "",
    description: "",
    videoUrl: "",
    pdfUrl: "",
    duration: 0,
    order: 1,
    freePreview: false,
    published: false,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (!courseId) {
        throw new Error("Course ID is missing. Open this page with ?courseId=YOUR_COURSE_ID.");
      }
      if (!form.title.trim()) {
        throw new Error("Please enter a lesson title.");
      }

      await createLesson({
        ...form,
        courseId,
        sectionId: sectionId || undefined,
      });

      router.push(`/admin/courses/${courseId}`);
      router.refresh();
    } catch (err) {
      console.error("Create lesson failed:", err);
      setError(err instanceof Error ? err.message : "Unable to create lesson.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6 md:p-8">
      <div>
        <h1 className="text-3xl font-bold">Add Lesson</h1>
        <p className="mt-2 text-gray-500">Create a lesson and add its learning resources.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl bg-white p-6 shadow">
        <div>
          <label className="mb-2 block font-medium">Lesson title</label>
          <input required value={form.title} onChange={(e) => update("title", e.target.value)}
            className="w-full rounded-lg border p-3" placeholder="Enter lesson title" />
        </div>

        <div>
          <label className="mb-2 block font-medium">Description</label>
          <textarea rows={4} value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className="w-full rounded-lg border p-3" placeholder="Describe what students will learn" />
        </div>

        <div>
          <label className="mb-2 block font-medium">Video URL</label>
          <input type="url" value={form.videoUrl} onChange={(e) => update("videoUrl", e.target.value)}
            className="w-full rounded-lg border p-3" placeholder="https://..." />
        </div>

        <div>
          <label className="mb-2 block font-medium">PDF / resource URL</label>
          <input type="url" value={form.pdfUrl} onChange={(e) => update("pdfUrl", e.target.value)}
            className="w-full rounded-lg border p-3" placeholder="https://..." />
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
            Publish lesson
          </label>
        </div>

        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}

        <div className="flex justify-end gap-3 border-t pt-5">
          <button type="button" onClick={() => router.back()} disabled={saving}
            className="rounded-lg border px-5 py-3">Cancel</button>
          <button type="submit" disabled={saving}
            className="rounded-lg bg-cyan-600 px-6 py-3 font-medium text-white disabled:opacity-50">
            {saving ? "Saving..." : "Create Lesson"}
          </button>
        </div>
      </form>
    </main>
  );
}


export default function AddLessonPage() {
  return (
    <Suspense fallback={<main className="p-8">Loading lesson form...</main>}>
      <AddLessonContent />
    </Suspense>
  );
}
