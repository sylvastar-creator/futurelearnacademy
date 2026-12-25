"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function StudentSubmissions() {
  const [submissions, setSubmissions] = useState<any[]>([]);

  useEffect(() => {
    loadSubmissions();
  }, []);

  async function loadSubmissions() {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, "submissions"),
      where("studentId", "==", auth.currentUser.uid)
    );

    const snap = await getDocs(q);

    const data = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setSubmissions(data);
  }

  return (
    <div className="max-w-6xl mx-auto py-10">

      <h1 className="text-4xl font-bold mb-8">
        My Assignment Submissions
      </h1>

      <div className="space-y-6">

        {submissions.map((item) => (

          <div
            key={item.id}
            className="bg-white shadow rounded-xl p-6"
          >

            <div className="flex justify-between">

              <div>

                <h2 className="text-xl font-bold">
                  {item.assignmentTitle}
                </h2>

                <p className="text-gray-500 mt-2">
                  Submitted:
                </p>

                <p>
                  {item.submittedAt?.toDate?.().toLocaleString()}
                </p>

              </div>

              <div className="text-right">

                <p className="font-semibold">
                  Status
                </p>

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded">

                  {item.status || "Submitted"}

                </span>

              </div>

            </div>

            <hr className="my-5" />

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <p className="font-semibold">

                  Marks

                </p>

                <p>

                  {item.marks ?? "-"}

                </p>

              </div>

              <div>

                <p className="font-semibold">

                  Feedback

                </p>

                <p>

                  {item.feedback || "Pending Review"}

                </p>

              </div>

            </div>

          </div>

        ))}

        {submissions.length === 0 && (

          <div className="text-gray-500">

            No assignments submitted.

          </div>

        )}

      </div>

    </div>
  );
}