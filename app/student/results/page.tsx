"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { getStudentResults } from "@/lib/firestore/quizResultService";
import Leaderboard from "@/components/student/Leaderboard";

export default function StudentResultsPage() {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadResults() {
      const user = auth.currentUser;

      if (!user) {
        setLoading(false);
        return;
      }

      const data = await getStudentResults(user.uid);

      setResults(data);
      setLoading(false);
    }

    loadResults();
  }, []);

  if (loading) {
    return (
      <div className="p-10 text-center text-xl">
        Loading Results...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Quiz Results
      </h1>

      {results.length === 0 && (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          No quiz attempts yet.
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">

        {results.map((result) => {

          const percentage = Math.round(
            (result.score / result.total) * 100
          );

          return (

            <div
              key={result.id}
              className="bg-white rounded-xl shadow-lg p-6"
            >

              <h2 className="text-xl font-bold">
                Quiz ID
              </h2>

              <p className="text-gray-600 mb-5">
                {result.quizId}
              </p>

              <div className="flex justify-between mb-3">

                <span>Score</span>

                <span className="font-bold">
                  {result.score} / {result.total}
                </span>

              </div>

              <div className="flex justify-between mb-3">

                <span>Percentage</span>

                <span className="font-bold">
                  {percentage}%
                </span>

              </div>

              <div className="flex justify-between mb-3">

                <span>Status</span>

                {result.passed ? (

                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">

                    Passed

                  </span>

                ) : (

                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">

                    Failed

                  </span>

                )}

              </div>

              <div className="text-gray-500 mt-5">

                {result.createdAt?.seconds
                  ? new Date(
                      result.createdAt.seconds * 1000
                    ).toLocaleDateString()
                  : "-"}
                  {results.length > 0 && (
    <Leaderboard
        courseId={results[0].courseId}
    />
)}

              </div>

            </div>

          );

        })}

      </div>

    </div>
  );
}