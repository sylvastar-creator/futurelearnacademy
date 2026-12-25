"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

import { getBadges } from "@/lib/student/badgeEngine";

export default function GamificationCard() {

  const [student, setStudent] = useState<any>(null);

  useEffect(() => {

    async function load() {

      const user = auth.currentUser;

      if (!user) return;

      const snap = await getDoc(
        doc(db, "students", user.uid)
      );

      if (snap.exists()) {

        setStudent(snap.data());

      }

    }

    load();

  }, []);

  if (!student) return null;

  const badges = getBadges(student);

  return (

    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-6">

        🎮 Learning Progress

      </h2>

      <div className="space-y-5">

        <div>

          <div className="flex justify-between">

            <span>XP</span>

            <strong>{student.xp || 0}</strong>

          </div>

          <div className="w-full h-3 bg-gray-200 rounded mt-2">

            <div
              className="h-3 bg-cyan-600 rounded"
              style={{
                width: `${student.xp % 100}%`,
              }}
            />

          </div>

        </div>

        <div className="flex justify-between">

          <span>Level</span>

          <strong>{student.level || 1}</strong>

        </div>

        <div className="flex justify-between">

          <span>🔥 Streak</span>

          <strong>{student.streak || 1}</strong>

        </div>

        <div className="mt-6">

          <h3 className="font-bold mb-3">

            Achievements

          </h3>

          <div className="flex flex-wrap gap-2">

            {badges.length === 0 ? (

              <span className="text-gray-500">

                No badges earned yet.

              </span>

            ) : (

              badges.map((badge) => (

                <span
                  key={badge}
                  className="bg-yellow-100 text-yellow-700 px-3 py-2 rounded-full"
                >

                  {badge}

                </span>

              ))

            )}

          </div>

        </div>

      </div>

    </div>

  );

}