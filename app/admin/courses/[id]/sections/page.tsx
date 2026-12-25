"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { useParams } from "next/navigation";

import {

getSections,

deleteSection,

} from "@/lib/firestore/courseSectionService";

import CourseSectionTable from "@/components/admin/CourseSectionTable";

export default function SectionsPage() {

  const params = useParams();

  const courseId = params.id as string;

  const [sections, setSections] = useState<any[]>([]);

  async function load() {

    const data = await getSections(courseId);

    setSections(data);

  }

  useEffect(() => {

    load();

  }, []);

  async function remove(id: string) {

    if (!confirm("Delete Section?")) return;

    await deleteSection(id);

    load();

  }

  return (

    <div className="p-8">

      <div className="flex justify-between mb-8">

        <h1 className="text-3xl font-bold">

          Course Sections

        </h1>

        <Link

          href={`/admin/courses/${courseId}/sections/add`}

          className="bg-cyan-600 text-white px-6 py-3 rounded-lg"

        >

          Add Section

        </Link>

      </div>

      <CourseSectionTable

        courseId={courseId}

        sections={sections}

        onDelete={remove}

      />

    </div>

  );

}