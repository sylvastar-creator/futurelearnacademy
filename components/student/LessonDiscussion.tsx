"use client";

import { useEffect, useState } from "react";

import {
  createDiscussion,
  getRootDiscussions,
} from "@/lib/firestore/courseDiscussionService";

import DiscussionReply from "./DiscussionReply";

import { auth } from "@/lib/firebase";

interface Props {
  courseId: string;
  sectionId: string;
  lessonId: string;
}

export default function LessonDiscussion({
  courseId,
  sectionId,
  lessonId,
}: Props) {
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const [discussions, setDiscussions] = useState<any[]>([]);

  useEffect(() => {
    loadDiscussions();
  }, [lessonId]);

  async function loadDiscussions() {
    const data = await getRootDiscussions(
      lessonId
    );

    setDiscussions(data);
  }

  async function submitDiscussion() {
    const user = auth.currentUser;

    if (!user) return;

    if (!message.trim()) return;

    setLoading(true);

    await createDiscussion({
      courseId,
      sectionId,
      lessonId,

      userId: user.uid,

      userName:
        user.displayName ||
        "Student",

      userEmail:
        user.email || "",

      userPhoto:
        user.photoURL || "",

      role: "student",

      message,

      depth: 0,
    });

    setMessage("");

    loadDiscussions();

    setLoading(false);
  }

  return (
    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-6">

        Lesson Discussion

      </h2>

      <div className="border rounded-xl p-5">

        <textarea
          rows={5}
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          placeholder="Ask your question..."
          className="w-full border rounded-lg p-4"
        />

        <div className="mt-4 flex justify-end">

          <button
            onClick={submitDiscussion}
            disabled={loading}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg"
          >
            {loading
              ? "Posting..."
              : "Post Question"}
          </button>

        </div>

      </div>

      <div className="mt-8 space-y-5">

        {discussions.length === 0 && (

          <div className="text-gray-500">

            No discussion yet.

            Be the first to ask.

          </div>

        )}

        {discussions.map((discussion) => (

          <DiscussionReply

            key={discussion.id}

            discussion={discussion}

            lessonId={lessonId}

          />

        ))}

      </div>

    </div>
  );
}