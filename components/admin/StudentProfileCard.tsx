"use client";

import Image from "next/image";

import { Student } from "@/types/student";

interface Props {
  student: Student;
  onEdit?: () => void;
  onDelete?: () => void;
  onBlock?: () => void;
  onActivate?: () => void;
}

export default function StudentProfileCard({
  student,
  onEdit,
  onDelete,
  onBlock,
  onActivate,
}: Props) {
  const badgeColor = {
    Active: "bg-green-600",
    Inactive: "bg-yellow-500",
    Blocked: "bg-red-600",
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">

      {/* Header */}

      <div className="bg-cyan-700 text-white p-6 flex items-center gap-6">

        <div className="relative h-24 w-24 rounded-full overflow-hidden bg-white">

          {student.photo ? (

            <Image
              src={student.photo}
              alt={student.fullName}
              fill
              className="object-cover"
            />

          ) : (

            <div className="flex items-center justify-center h-full text-black font-bold text-3xl">

              {student.fullName?.charAt(0)}

            </div>

          )}

        </div>

        <div>

          <h2 className="text-2xl font-bold">

            {student.fullName}

          </h2>

          <p>{student.email}</p>

          <p>{student.mobile}</p>

        </div>

      </div>

      {/* Body */}

      <div className="grid grid-cols-2 gap-6 p-6">

        <Info title="Admission No" value={student.admissionNo} />

        <Info title="Gender" value={student.gender} />

        <Info title="Qualification" value={student.qualification} />

        <Info title="Parent" value={student.parentName} />

        <Info title="Parent Mobile" value={student.parentMobile} />

        <Info title="Occupation" value={student.occupation} />

        <Info title="Address" value={student.address} />

        <Info title="City" value={student.city} />

        <Info title="State" value={student.state} />

        <Info title="Country" value={student.country} />

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-4 gap-4 px-6 pb-6">

        <Stat
          title="Courses"
          value={student.enrolledCourses}
        />

        <Stat
          title="Completed"
          value={student.completedCourses}
        />

        <Stat
          title="Certificates"
          value={student.certificates}
        />

        <Stat
          title="Badges"
          value={student.badges}
        />

      </div>

      <div className="grid grid-cols-2 gap-4 px-6 pb-6">

        <Stat
          title="Learning Hours"
          value={student.totalLearningHours}
        />

        <div>

          <div className="text-sm text-gray-500">

            Status

          </div>

          <span
            className={`inline-block mt-2 px-4 py-2 rounded-full text-white ${badgeColor[student.status]}`}
          >

            {student.status}

          </span>

        </div>

      </div>

      {/* Footer */}

      <div className="border-t p-6 flex gap-3 flex-wrap">

        <button
          onClick={onEdit}
          className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >

          Edit

        </button>

        <button
          onClick={onDelete}
          className="px-5 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
        >

          Delete

        </button>

        {student.status === "Blocked" ? (

          <button
            onClick={onActivate}
            className="px-5 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
          >

            Activate

          </button>

        ) : (

          <button
            onClick={onBlock}
            className="px-5 py-2 rounded-lg bg-yellow-600 text-white hover:bg-yellow-700"
          >

            Block

          </button>

        )}

      </div>

    </div>
  );
}

function Info({
  title,
  value,
}: {
  title: string;
  value: any;
}) {
  return (
    <div>

      <div className="text-gray-500 text-sm">

        {title}

      </div>

      <div className="font-semibold mt-1">

        {value || "-"}

      </div>

    </div>
  );
}

function Stat({
  title,
  value,
}: {
  title: string;
  value: any;
}) {
  return (
    <div className="rounded-lg border p-4 text-center">

      <div className="text-gray-500 text-sm">

        {title}

      </div>

      <div className="text-3xl font-bold mt-2 text-cyan-700">

        {value ?? 0}

      </div>

    </div>
  );
}