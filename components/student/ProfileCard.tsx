"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { auth } from "@/lib/firebase";
import { getStudent } from "@/lib/firestore/studentService";
import { getBadges } from "@/lib/student/badgeEngine";

export default function ProfileCard() {

  const [student, setStudent] = useState<any>(null);

  useEffect(() => {

    async function load() {

      const user = auth.currentUser;

      if (!user) return;

      const data = await getStudent(user.uid);

      setStudent(data);

    }

    load();

  }, []);

  if (!student) return null;

  const badges = getBadges(student);

  return (

    <div className="bg-white rounded-xl shadow p-8 text-center">

      <Image
        src={student.photoURL || "/avatar.png"}
        alt="profile"
        width={120}
        height={120}
        className="rounded-full mx-auto"
      />

      <h2 className="text-2xl font-bold mt-5">

        {student.name}

      </h2>

      <p className="text-gray-600">

        {student.email}

      </p>

      <div className="grid grid-cols-3 gap-3 mt-6">

        <div>

          <div className="text-2xl font-bold text-cyan-600">

            {student.level || 1}

          </div>

          <p className="text-sm">

            Level

          </p>

        </div>

        <div>

          <div className="text-2xl font-bold text-green-600">

            {student.xp || 0}

          </div>

          <p className="text-sm">

            XP

          </p>

        </div>

        <div>

          <div className="text-2xl font-bold text-orange-600">

            {student.streak || 0}

          </div>

          <p className="text-sm">

            🔥 Streak

          </p>

        </div>

      </div>

      <div className="mt-6">

        <h3 className="font-bold mb-3">

          Achievements

        </h3>

        <div className="flex flex-wrap justify-center gap-2">

          {badges.length === 0 ? (

            <span className="text-gray-500">

              No badges yet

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

  );

}