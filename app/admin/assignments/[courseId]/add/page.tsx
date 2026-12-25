"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { addAssignment } from "@/lib/firestore/assignmentService";

export default function AddAssignment() {

  const router = useRouter();

  const params = useParams();

  const courseId = params.courseId as string;

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [dueDate, setDueDate] = useState("");

  async function save() {

    await addAssignment(courseId, {
      title,
      description,
      dueDate,
    });

    router.push(`/admin/assignments/${courseId}`);
  }

  return (

    <div className="max-w-xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-8">

        New Assignment

      </h1>

      <input
        placeholder="Title"
        className="border w-full p-3 mb-4 rounded"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <textarea
        placeholder="Description"
        className="border w-full p-3 mb-4 rounded"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <input
        type="date"
        className="border w-full p-3 mb-6 rounded"
        value={dueDate}
        onChange={(e) =>
          setDueDate(e.target.value)
        }
      />

      <button
        onClick={save}
        className="bg-cyan-600 text-white px-6 py-3 rounded"
      >

        Save Assignment

      </button>

    </div>

  );
}