"use client";

import { useState } from "react";

export default function QuizForm({
  initialData = {},
  onSubmit,
}: any) {

  const [title, setTitle] = useState(initialData.title || "");
  const [duration, setDuration] = useState(initialData.duration || "");
  const [passMarks, setPassMarks] = useState(initialData.passMarks || "");

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();

        onSubmit({
          title,
          duration: Number(duration),
          passMarks: Number(passMarks),
        });
      }}
    >

      <input
        className="w-full border p-3 rounded-lg"
        placeholder="Quiz Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="w-full border p-3 rounded-lg"
        placeholder="Duration in Minutes"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <input
        className="w-full border p-3 rounded-lg"
        placeholder="Pass Marks"
        value={passMarks}
        onChange={(e) => setPassMarks(e.target.value)}
      />

      <button className="bg-cyan-600 text-white px-8 py-3 rounded-lg">
        Save Quiz
      </button>

    </form>
  );
}