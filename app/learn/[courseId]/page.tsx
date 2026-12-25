"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { auth } from "@/lib/firebase";

import { getCourse } from "@/lib/firestore/courseService";
import { getLessons } from "@/lib/firestore/lessonService";

import {
  saveLessonProgress,
  getCompletedLessons,
  saveResumeLesson,
  getResumeLesson,
} from "@/lib/firestore/progressService";

import CourseSidebar from "@/components/course/CourseSidebar";
import VideoPlayer from "@/components/course/VideoPlayer";
import LessonContent from "@/components/course/LessonContent";

export default function LearnPage() {
  const params = useParams();
  const courseId = params.courseId as string;

  const [course, setCourse] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [currentLesson, setCurrentLesson] = useState<any>(null);

  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const [loading, setLoading] = useState(true);

  async function completeLesson() {
    const user = auth.currentUser;

    if (!user || !currentLesson) return;

    try {
      await saveLessonProgress(
        user.uid,
        courseId,
        currentLesson.id
      );

      await saveResumeLesson(
        user.uid,
        courseId,
        currentLesson.id
      );

      const completed =
        await getCompletedLessons(
          user.uid,
          courseId
        );

      setCompletedLessons(completed);

      alert("Lesson Completed");
    } catch (err) {
      console.error(err);
      alert("Unable to save lesson progress");
    }
  }

  useEffect(() => {
    if (!courseId) return;

    async function loadData() {
      try {
        const courseData = await getCourse(courseId);
        const lessonData = await getLessons(courseId);

        setCourse(courseData);
        setLessons(lessonData);

        const user = auth.currentUser;

        if (user) {
          const completed =
            await getCompletedLessons(
              user.uid,
              courseId
            );

          setCompletedLessons(completed);

          const resume =
            await getResumeLesson(
              user.uid,
              courseId
            );

          if (resume) {
            const lesson = lessonData.find(
              (l: any) => l.id === resume
            );

            if (lesson) {
              setCurrentLesson(lesson);
            } else {
              setCurrentLesson(lessonData[0]);
            }
          } else {
            setCurrentLesson(lessonData[0]);
          }
        } else {
          setCurrentLesson(lessonData[0]);
        }
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    }

    loadData();
  }, [courseId]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-2xl">
        Loading...
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex h-screen items-center justify-center text-2xl text-red-600">
        Course Not Found
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <CourseSidebar
        lessons={lessons}
        currentLesson={currentLesson}
        completedLessons={completedLessons}
        onSelect={setCurrentLesson}
      />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold mb-8">
          {course.title}
        </h1>

        <div className="mb-8">

          <div className="flex justify-between mb-2">

            <span className="font-semibold">
              Course Progress
            </span>

            <span>
              {completedLessons.length} / {lessons.length}
            </span>

          </div>

          <div className="w-full h-4 rounded-full bg-gray-300">

            <div
              className="h-4 rounded-full bg-green-600"
              style={{
                width: `${
                  lessons.length
                    ? (completedLessons.length /
                        lessons.length) *
                      100
                    : 0
                }%`,
              }}
            />

          </div>

        </div>

        {currentLesson ? (
          <>

            <VideoPlayer
              videoUrl={currentLesson.videoUrl}
            />

            <LessonContent
              lesson={currentLesson}
            />

            <button
              onClick={completeLesson}
              className="mt-8 rounded-lg bg-green-600 px-8 py-3 text-white hover:bg-green-700"
            >
              Mark Lesson Completed
            </button>

          </>
        ) : (
          <div className="text-xl text-gray-500">
            No lessons available.
          </div>
        )}

      </div>
    </div>
  );
}