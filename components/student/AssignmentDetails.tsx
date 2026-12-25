"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/firebase";

import { getAssignment } from "@/lib/firestore/assignmentService";
import { getStudentSubmission } from "@/lib/firestore/submissionService";

import AssignmentUpload from "./AssignmentUpload";

export default function AssignmentDetails() {

  const params = useParams();

  const assignmentId =
    params.assignmentId as string;

  const [assignment, setAssignment] = useState<any>(null);

  const [submission, setSubmission] = useState<any>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    load();

  }, []);

  async function load() {

    const user = auth.currentUser;

    if (!user) return;

    const data =
      await getAssignment(assignmentId);

    setAssignment(data);

    const result =
      await getStudentSubmission(
        user.uid,
        assignmentId
      );

    if (result.length) {

      setSubmission(result[0]);

    }

    setLoading(false);

  }

  if (loading)

    return <div className="p-8">Loading...</div>;

  return (

    <div className="space-y-8">

      <div className="bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold">

          {assignment.title}

        </h1>

        <p className="mt-5">

          {assignment.description}

        </p>

        <div className="mt-8 flex gap-4">

          <a

            href={assignment.fileUrl}

            target="_blank"

            className="bg-cyan-600 text-white px-6 py-3 rounded-lg"

          >

            Download Assignment

          </a>

        </div>

      </div>

      <AssignmentUpload
courseId={assignment.courseId}
assignmentId={assignment.id}
submission={submission}
/>

    </div>

  );

}