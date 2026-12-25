"use client";

import { useEffect, useMemo, useState } from "react";

import {
  getLessonDiscussions,
  pinDiscussion,
  resolveDiscussion,
  approveDiscussion,
  rejectDiscussion,
  deleteDiscussion,
} from "@/lib/firestore/courseDiscussionService";

interface Props {
  lessonId: string;
}

export default function DiscussionModerationTable({
  lessonId,
}: Props) {

  const [rows, setRows] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    load();
  }, [lessonId]);

  async function load() {
    const data = await getLessonDiscussions(
      lessonId
    );

    setRows(data);
  }

  async function togglePin(item: any) {
    await pinDiscussion(
      item.id,
      !item.pinned
    );

    load();
  }

  async function toggleResolve(item: any) {
    await resolveDiscussion(
      item.id,
      !item.resolved
    );

    load();
  }

  async function toggleApproval(item: any) {

    if (item.approved) {
      await rejectDiscussion(item.id);
    } else {
      await approveDiscussion(item.id);
    }

    load();

  }

  async function remove(id: string) {

    const ok = window.confirm(
      "Delete this discussion?"
    );

    if (!ok) return;

    await deleteDiscussion(id);

    load();

  }

  const filtered = useMemo(() => {

    return rows.filter((r) => {

      const keyword = search.toLowerCase();

      return (
        r.userName?.toLowerCase().includes(keyword) ||
        r.message?.toLowerCase().includes(keyword)
      );

    });

  }, [rows, search]);

  return (

    <div className="bg-white rounded-xl shadow p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">

          Lesson Discussions

        </h2>

        <input
          className="border rounded-lg px-4 py-2 w-80"
          placeholder="Search discussion..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      <div className="overflow-auto">

        <table className="min-w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left p-3">
                User
              </th>

              <th className="text-left p-3">
                Role
              </th>

              <th className="text-left p-3">
                Message
              </th>

              <th className="text-center p-3">
                Likes
              </th>

              <th className="text-center p-3">
                Replies
              </th>

              <th className="text-center p-3">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filtered.map((item) => (

              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-3">

                  {item.userName}

                </td>

                <td className="p-3">

                  {item.role}

                </td>

                <td className="p-3 max-w-lg">

                  {item.message}

                </td>

                <td className="text-center">

                  {item.likes}

                </td>

                <td className="text-center">

                  {item.replies}

                </td>

                <td>

                  <div className="flex gap-2 flex-wrap justify-center">

                    <button
                      onClick={() =>
                        togglePin(item)
                      }
                      className="px-3 py-1 rounded bg-yellow-500 text-white"
                    >
                      {item.pinned
                        ? "Unpin"
                        : "Pin"}
                    </button>

                    <button
                      onClick={() =>
                        toggleResolve(item)
                      }
                      className="px-3 py-1 rounded bg-green-600 text-white"
                    >
                      {item.resolved
                        ? "Unresolve"
                        : "Resolve"}
                    </button>

                    <button
                      onClick={() =>
                        toggleApproval(item)
                      }
                      className="px-3 py-1 rounded bg-blue-600 text-white"
                    >
                      {item.approved
                        ? "Reject"
                        : "Approve"}
                    </button>

                    <button
                      onClick={() =>
                        remove(item.id)
                      }
                      className="px-3 py-1 rounded bg-red-600 text-white"
                    >
                      Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}