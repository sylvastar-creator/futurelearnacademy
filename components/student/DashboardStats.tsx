"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import {
  getStudentCertificates,
} from "@/lib/firestore/certificateService";
import {
  getCompletedLessons,
} from "@/lib/firestore/progressService";
import {
  getMyCourses,
} from "@/lib/firestore/enrollmentService";

export default function DashboardStats() {
  const [stats, setStats] = useState({
    courses: 0,
    lessons: 0,
    certificates: 0,
  });

  useEffect(() => {
    async function load() {
      const user = auth.currentUser;

      if (!user) return;

      const courses = await getMyCourses(user.uid);

      let lessonCount = 0;

      for (const course of courses) {
        const completed = await getCompletedLessons(
          user.uid,
          course.id
        );

        lessonCount += completed.length;
      }

      const certificates =
        await getStudentCertificates(user.uid);

      setStats({
        courses: courses.length,
        lessons: lessonCount,
        certificates: certificates.length,
      });
    }

    load();
  }, []);

  return (
    <div className="grid lg:grid-cols-4 gap-6 mt-8">

      <Card
        title="Courses"
        value={stats.courses}
        color="text-cyan-600"
      />

      <Card
        title="Lessons"
        value={stats.lessons}
        color="text-green-600"
      />

      <Card
        title="Certificates"
        value={stats.certificates}
        color="text-orange-600"
      />

      <Card
        title="Progress"
        value={`${stats.lessons}`}
        color="text-purple-600"
      />

    </div>
  );
}

function Card({
  title,
  value,
  color,
}: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <p className="text-gray-500">
        {title}
      </p>

      <h2 className={`text-4xl font-bold mt-3 ${color}`}>
        {value}
      </h2>

    </div>
  );
}