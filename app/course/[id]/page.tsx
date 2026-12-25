"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

import { getCourse } from "@/lib/firestore/courseService";
import EnrollButton from "@/components/student/EnrollButton";

export default function CoursePage() {
  const params = useParams();
  const id = params.id as string;

  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCourse() {
      if (!id) return;

      try {
        const data = await getCourse(id);
        setCourse(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadCourse();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20 text-2xl">
        Loading Course...
      </div>
    );
  }

  if (!course) {
    return (
      <div className="text-center py-20 text-red-600 text-2xl">
        Course not found
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">

      <Image
        src={course.image}
        alt={course.title}
        width={1200}
        height={500}
        className="rounded-xl w-full h-[450px] object-cover"
      />

      <h1 className="text-5xl font-bold mt-8">
        {course.title}
      </h1>

      <p className="mt-6 text-lg text-gray-600">
        {course.description}
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-bold">Instructor</h3>
          <p>{course.instructor}</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-bold">Duration</h3>
          <p>{course.duration}</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-bold">Lessons</h3>
          <p>{course.lessons}</p>
        </div>

      </div>

      <div className="mt-10 rounded-xl bg-cyan-50 p-8">

        <h2 className="text-2xl font-bold mb-4">
          What You'll Learn
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>Complete fundamentals</li>
          <li>Hands-on projects</li>
          <li>Real-world applications</li>
          <li>Interview preparation</li>
          <li>Certificate of completion</li>
        </ul>

      </div>

      <div className="mt-10">
        <EnrollButton courseId={course.id} />
      </div>

    </div>
  );
}