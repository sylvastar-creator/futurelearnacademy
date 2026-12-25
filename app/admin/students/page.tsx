"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import StudentTable from "@/components/admin/StudentTable";
import { getStudents } from "@/lib/firestore/studentService";
import { Student } from "@/types/student";

export default function StudentsPage() {

  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    setLoading(true);

    const data = await getStudents();

    setStudents(data as Student[]);

    setLoading(false);
  }

  if (loading) {
    return (
      <div className="p-8">
        Loading Students...
      </div>
    );
  }

  return (

    <div className="p-8 space-y-6">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold">

            Students

          </h1>

          <p className="text-gray-500">

            Manage enrolled students

          </p>

        </div>

        <Link
          href="/admin/students/new"
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg"
        >

          + Add Student

        </Link>

      </div>

      <StudentTable
        students={students}
      />

    </div>

  );

}