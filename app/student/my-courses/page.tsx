"use client";

import { useEffect, useState } from "react";

import StudentNavbar from "@/components/student/StudentNavbar";
import StudentSidebar from "@/components/student/StudentSidebar";
import MyCourseCard from "@/components/student/MyCourseCard";

import { auth } from "@/lib/firebase";
import { getMyCourses } from "@/lib/firestore/enrollmentService";
import { getLessons } from "@/lib/firestore/lessonService";
import { getCompletedLessons } from "@/lib/firestore/progressService";

export default function MyCoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  async function loadCourses() {
    const user = auth.currentUser;

    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const enrolledCourses = await getMyCourses(user.uid);

      const data = [];

      for (const course of enrolledCourses) {
        const lessons = await getLessons(course.id);

        const completed = await getCompletedLessons(
          user.uid,
          course.id
        );

        const progress =
          lessons.length === 0
            ? 0
            : Math.round(
                (completed.length / lessons.length) * 100
              );

        data.push({
          ...course,
          progress,
        });
      }

      setCourses(data);
    } catch (error) {
      console.error("Unable to load courses", error);
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <StudentNavbar />

      <div className="flex">

        <StudentSidebar />

        <main className="flex-1 p-8">

          <h1 className="text-4xl font-bold mb-8">
            My Courses
          </h1>

          {loading ? (

            <div className="text-lg">
              Loading courses...
            </div>

          ) : courses.length === 0 ? (

            <div className="bg-white rounded-xl shadow-lg p-8 text-center">

              <h2 className="text-2xl font-semibold">
                No Courses Found
              </h2>

              <p className="mt-3 text-gray-500">
                You haven't enrolled in any courses yet.
              </p>

            </div>

          ) : (

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

              {courses.map((course) => (

                <MyCourseCard
                  key={course.id}
                  course={course}
                />

              ))}

            </div>

          )}

        </main>

      </div>

    </div>
  );
}