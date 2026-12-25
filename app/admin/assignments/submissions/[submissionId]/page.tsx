"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export default function GradeSubmissionPage() {
  const params = useParams();

  const submissionId = params.submissionId as string;

  const [submission, setSubmission] = useState<any>(null);

  const [marks, setMarks] = useState("");

  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    loadSubmission();
  }, []);

  async function loadSubmission() {
    const snap = await getDoc(
      doc(db, "submissions", submissionId)
    );

    if (!snap.exists()) return;

  const data: any = {
  id: snap.id,
  ...snap.data(),
};

    setSubmission(data);

    setMarks(data.marks || "");

    setFeedback(data.feedback || "");
  }

  async function saveGrade() {
    await updateDoc(
      doc(db, "submissions", submissionId),
      {
        marks: Number(marks),
        feedback,
        status: "graded",
      }
    );

    alert("Submission graded successfully.");
  }

  if (!submission)
    return (
      <div className="p-10">
        Loading...
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Grade Assignment
      </h1>

      <div className="bg-white rounded-xl shadow p-6 space-y-5">

        <div>
          <strong>Student</strong>

          <p>{submission.studentName}</p>
        </div>

        <div>
          <strong>Submitted Answer</strong>

          <p className="mt-2 whitespace-pre-wrap">
            {submission.answer}
          </p>
        </div>

        <div>
          <label className="font-semibold">
            Marks
          </label>

          <input
            type="number"
            value={marks}
            onChange={(e)=>setMarks(e.target.value)}
            className="w-full mt-2 border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="font-semibold">
            Feedback
          </label>

          <textarea
            rows={5}
            value={feedback}
            onChange={(e)=>setFeedback(e.target.value)}
            className="w-full mt-2 border rounded-lg p-3"
          />
        </div>

        <button
          onClick={saveGrade}
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Save Grade
        </button>

      </div>

    </div>
  );
}