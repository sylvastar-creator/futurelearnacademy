"use client";

import { useState } from "react";

export default function ExamForm({
  initialData = {},
  onSubmit,
}: {
  initialData?: any;
  onSubmit: (data: any) => void;
}) {
  const [form, setForm] = useState({
    title: initialData.title || "",
    description: initialData.description || "",
    courseId: initialData.courseId || "",
    duration: initialData.duration || 60,
    totalMarks: initialData.totalMarks || 100,
    passingMarks: initialData.passingMarks || 40,
    totalQuestions: initialData.totalQuestions || 20,
    active: initialData.active ?? true,
  });

  function handleChange(e: any) {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function submit(e: any) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form
      onSubmit={submit}
      className="bg-white rounded-xl shadow p-8 space-y-5"
    >
      <input
        name="title"
        placeholder="Exam Title"
        value={form.title}
        onChange={handleChange}
        className="w-full border p-3 rounded"
      />

      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="w-full border p-3 rounded"
      />

      <input
        name="courseId"
        placeholder="Course ID"
        value={form.courseId}
        onChange={handleChange}
        className="w-full border p-3 rounded"
      />

      <div className="grid grid-cols-2 gap-4">
        <input
          type="number"
          name="duration"
          placeholder="Duration"
          value={form.duration}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          type="number"
          name="totalQuestions"
          placeholder="Questions"
          value={form.totalQuestions}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          type="number"
          name="totalMarks"
          placeholder="Total Marks"
          value={form.totalMarks}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          type="number"
          name="passingMarks"
          placeholder="Passing Marks"
          value={form.passingMarks}
          onChange={handleChange}
          className="border p-3 rounded"
        />
      </div>

      <label className="flex gap-3 items-center">
        <input
          type="checkbox"
          name="active"
          checked={form.active}
          onChange={handleChange}
        />
        Publish Exam
      </label>

      <button
        className="bg-cyan-600 text-white px-8 py-3 rounded-lg"
      >
        Save Exam
      </button>
    </form>
  );
}