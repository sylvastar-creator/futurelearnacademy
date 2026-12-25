"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import {
  getBookmarks,
  removeBookmark,
} from "@/lib/firestore/courseBookmarkService";

interface Bookmark {
  id: string;
  userId?: string;
  courseId?: string;
  courseTitle?: string;
  title?: string;
  description?: string;
  thumbnail?: string;
}

export default function StudentBookmarksPage() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState("");

  useEffect(() => {
    let active = true;

    async function loadBookmarks() {
      const user = auth.currentUser;
      if (!user) {
        if (active) {
          setError("Please sign in to view your saved courses.");
          setLoading(false);
        }
        return;
      }

      try {
        const result = await getBookmarks(user.uid);
        if (active) setBookmarks(result as Bookmark[]);
      } catch (err) {
        console.error("Load bookmarks failed:", err);
        if (active) setError("Unable to load bookmarks. Please check database access.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadBookmarks();
    return () => { active = false; };
  }, []);

  async function handleRemove(bookmarkId: string) {
    setRemovingId(bookmarkId);
    setError("");

    try {
      await removeBookmark(bookmarkId);
      setBookmarks((current) => current.filter((item) => item.id !== bookmarkId));
    } catch (err) {
      console.error("Remove bookmark failed:", err);
      setError("Unable to remove this bookmark.");
    } finally {
      setRemovingId("");
    }
  }

  if (loading) return <main className="p-8">Loading your bookmarks...</main>;

  return (
    <main className="space-y-6 p-6 md:p-8">
      <div>
        <h1 className="text-3xl font-bold">My Bookmarks</h1>
        <p className="mt-2 text-gray-500">Courses you have saved for later.</p>
      </div>

      {error && <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">{error}</p>}

      {bookmarks.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow">
          <h2 className="text-xl font-semibold">No saved courses yet</h2>
          <p className="mt-2 text-gray-500">Bookmark a course to find it here later.</p>
          <Link href="/courses" className="mt-5 inline-block rounded-lg bg-cyan-600 px-5 py-3 text-white">
            Explore Courses
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {bookmarks.map((bookmark) => {
            const title = bookmark.courseTitle || bookmark.title || "Saved course";
            const courseId = bookmark.courseId;
            return (
              <article key={bookmark.id} className="overflow-hidden rounded-xl bg-white shadow">
                {bookmark.thumbnail && (
                  <img src={bookmark.thumbnail} alt="" className="h-40 w-full object-cover" />
                )}
                <div className="space-y-4 p-5">
                  <h2 className="text-xl font-semibold">{title}</h2>
                  {bookmark.description && <p className="text-sm text-gray-600">{bookmark.description}</p>}
                  <div className="flex flex-wrap gap-3">
                    {courseId ? (
                      <Link href={`/courses/${courseId}`}
                        className="rounded-lg bg-cyan-600 px-4 py-2 text-white">
                        View Course
                      </Link>
                    ) : (
                      <span className="text-sm text-gray-500">Course link unavailable</span>
                    )}
                    <button type="button" onClick={() => void handleRemove(bookmark.id)}
                      disabled={removingId === bookmark.id}
                      className="rounded-lg border px-4 py-2 disabled:opacity-50">
                      {removingId === bookmark.id ? "Removing..." : "Remove"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
