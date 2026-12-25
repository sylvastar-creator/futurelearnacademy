"use client";

import { useEffect, useState } from "react";
import { getCourseLeaderboard } from "@/lib/firestore/quizResultService";

export default function Leaderboard({
  courseId,
}: {
  courseId: string;
}) {
  const [leaders, setLeaders] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const data = await getCourseLeaderboard(courseId);
      setLeaders(data);
    }

    load();
  }, [courseId]);

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        🏆 Leaderboard
      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="text-left py-3">
              Rank
            </th>

            <th className="text-left">
              Student
            </th>

            <th className="text-left">
              Score
            </th>

          </tr>

        </thead>

        <tbody>

          {leaders.map((student, index) => (

            <tr
              key={student.id}
              className="border-b"
            >

              <td className="py-3">
                #{index + 1}
              </td>

              <td>
                {student.studentName || "Student"}
              </td>

              <td>
                {student.score}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}