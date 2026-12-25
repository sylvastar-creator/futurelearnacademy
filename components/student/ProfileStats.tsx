"use client";

import { useEffect, useState } from "react";

import { auth } from "@/lib/firebase";
import { getStudent } from "@/lib/firestore/studentService";

export default function ProfileStats() {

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

  return (

    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-2xl font-bold mb-6">

        Statistics

      </h2>

      <div className="space-y-4">

        <div className="flex justify-between">

          <span>Enrolled Courses</span>

          <strong>

            {student.enrolledCourses?.length || 0}

          </strong>

        </div>

        <div className="flex justify-between">

          <span>Completed Courses</span>

          <strong>

            {student.completedCourses?.length || 0}

          </strong>

        </div>

        <div className="flex justify-between">

          <span>Certificates</span>

          <strong>

            {student.certificates || 0}

          </strong>

        </div>

        <div className="flex justify-between">

          <span>Learning Hours</span>

          <strong>

            {student.learningHours || 0}

          </strong>

        </div>

        <div className="flex justify-between">

          <span>XP Earned</span>

          <strong className="text-cyan-600">

            {student.xp || 0}

          </strong>

        </div>

        <div className="flex justify-between">

          <span>Current Level</span>

          <strong className="text-green-600">

            {student.level || 1}

          </strong>

        </div>

        <div className="flex justify-between">

          <span>Learning Streak</span>

          <strong className="text-orange-600">

            🔥 {student.streak || 0}

          </strong>

        </div>

      </div>

    </div>

  );

}