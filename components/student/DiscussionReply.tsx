"use client";

import { useEffect, useState } from "react";

import {
  createDiscussion,
  getReplies,
  likeDiscussion,
} from "@/lib/firestore/courseDiscussionService";

import { auth } from "@/lib/firebase";

interface Props {
  discussion: any;
  lessonId: string;
}

export default function DiscussionReply({
  discussion,
  lessonId,
}: Props) {

  const [reply, setReply] = useState("");

  const [showReply, setShowReply] = useState(false);

  const [replies, setReplies] = useState<any[]>([]);

  useEffect(() => {
    loadReplies();
  }, []);

  async function loadReplies() {
    const data = await getReplies(discussion.id);

    setReplies(data);
  }

  async function submitReply() {

    const user = auth.currentUser;

    if (!user) return;

    if (!reply.trim()) return;

    await createDiscussion({

      courseId: discussion.courseId,

      sectionId: discussion.sectionId,

      lessonId,

      parentId: discussion.id,

      rootId: discussion.rootId || discussion.id,

      depth: discussion.depth + 1,

      userId: user.uid,

      userName:
        user.displayName || "Student",

      userEmail:
        user.email || "",

      userPhoto:
        user.photoURL || "",

      role: "student",

      message: reply,

    });

    setReply("");

    setShowReply(false);

    loadReplies();
  }

  return (

    <div className="border rounded-xl p-5">

      <div className="flex justify-between">

        <div>

          <h3 className="font-semibold">

            {discussion.userName}

          </h3>

          <div className="text-sm text-gray-500">

            {discussion.role}

          </div>

        </div>

        <div className="flex gap-2">

          {discussion.pinned && (

            <span className="bg-yellow-400 px-2 py-1 rounded text-xs">

              📌 Pinned

            </span>

          )}

          {discussion.resolved && (

            <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">

              ✓ Resolved

            </span>

          )}

        </div>

      </div>

      <p className="mt-4 whitespace-pre-wrap">

        {discussion.message}

      </p>

      <div className="mt-5 flex gap-4">

        <button
          onClick={() => likeDiscussion(discussion.id)}
          className="text-cyan-600"
        >
          👍 {discussion.likes}
        </button>

        <button
          onClick={() => setShowReply(!showReply)}
          className="text-gray-700"
        >
          Reply
        </button>

      </div>

      {showReply && (

        <div className="mt-5">

          <textarea
            rows={4}
            value={reply}
            onChange={(e) =>
              setReply(e.target.value)
            }
            className="w-full border rounded-lg p-3"
            placeholder="Write your reply..."
          />

          <button
            onClick={submitReply}
            className="mt-3 bg-cyan-600 text-white px-5 py-2 rounded-lg"
          >
            Post Reply
          </button>

        </div>

      )}

      {replies.length > 0 && (

        <div className="mt-8 ml-8 border-l-2 pl-6 space-y-5">

          {replies.map((item) => (

            <DiscussionReply
              key={item.id}
              discussion={item}
              lessonId={lessonId}
            />

          ))}

        </div>

      )}

    </div>

  );

}