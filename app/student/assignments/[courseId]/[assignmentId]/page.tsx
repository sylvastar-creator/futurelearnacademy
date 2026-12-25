"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getAssignment } from "@/lib/firestore/assignmentService";
import AssignmentUpload from "@/components/student/AssignmentUpload";

export default function AssignmentPage() {

  const params = useParams();

  const courseId = params.courseId as string;

  const assignmentId = params.assignmentId as string;

  const [assignment, setAssignment] = useState<any>(null);

  useEffect(() => {

    async function load() {

      const data = await getAssignment(
        courseId,
        assignmentId
      );

      setAssignment(data);

    }

    load();

  }, [courseId, assignmentId]);

  if (!assignment) {

    return (

      <div className="p-10">

        Loading...

      </div>

    );

  }

  return (

    <div className="max-w-4xl mx-auto p-8">

      <h1 className="text-4xl font-bold">

        {assignment.title}

      </h1>

      <div className="mt-8 bg-white rounded-xl shadow p-8">

        <p className="text-lg">

          {assignment.description}

        </p>

        <div className="mt-6">

          <span className="font-semibold">

            Due Date :

          </span>

          {" "}

          {assignment.dueDate}

        </div>

      </div>

      <AssignmentUpload

courseId={courseId}

assignmentId={assignmentId}

/>

    </div>

  );

}