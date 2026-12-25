"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getAssignments } from "@/lib/firestore/assignmentService";
import { useEffect, useState } from "react";

export default function CourseAssignments() {

  const params = useParams();

  const courseId = params.courseId as string;

  const [assignments, setAssignments] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      setAssignments(
        await getAssignments(courseId)
      );
    }

    load();
  }, [courseId]);

  return (

    <div className="max-w-6xl mx-auto p-8">

      <div className="flex justify-between mb-8">

        <h1 className="text-4xl font-bold">

          Assignments

        </h1>

        <Link
          href={`/admin/assignments/${courseId}/add`}
          className="bg-cyan-600 text-white px-5 py-3 rounded"
        >

          Add Assignment

        </Link>

      </div>

      <div className="space-y-5">

        {assignments.map(item => (

          <div
            key={item.id}
            className="bg-white shadow rounded-xl p-6"
          >

            <h2 className="font-bold">

              {item.title}

            </h2>

            <p>

              {item.description}

            </p>

          </div>

        ))}

      </div>

    </div>

  );
}