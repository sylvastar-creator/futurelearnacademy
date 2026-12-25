"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { useParams } from "next/navigation";

import {

getLessons,

deleteLesson,

} from "@/lib/firestore/courseLessonService";

import CourseLessonTable from "@/components/admin/CourseLessonTable";

export default function LessonsPage() {

  const params = useParams();

  const courseId = params.id as string;

  const sectionId = params.sectionId as string;

  const [lessons, setLessons] = useState<any[]>([]);

  async function loadLessons() {

    const data = await getLessons(sectionId);

    setLessons(data);

  }

  useEffect(() => {

    loadLessons();

  }, []);

  async function remove(id:string){

    if(!confirm("Delete Lesson?")) return;

    await deleteLesson(id);

    loadLessons();

  }

  return(

    <div className="p-8">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-3xl font-bold">

            Course Lessons

          </h1>

          <p className="text-gray-500">

            Manage lessons inside this section

          </p>

        </div>

        <Link

          href={`/admin/courses/${courseId}/sections/${sectionId}/lessons/add`}

          className="bg-cyan-600 text-white px-6 py-3 rounded-lg"

        >

          + Add Lesson

        </Link>

      </div>

      <CourseLessonTable

        courseId={courseId}

        sectionId={sectionId}

        lessons={lessons}

        onDelete={remove}

      />

    </div>

  );

}