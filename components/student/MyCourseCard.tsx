"use client";

import Image from "next/image";
import Link from "next/link";

interface Props {
  course: any;
}

export default function MyCourseCard({ course }: Props) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">

      {/* Course Image */}

      <div className="relative">

        <Image
          src={course.image || "/course-placeholder.jpg"}
          alt={course.title}
          width={700}
          height={400}
          className="w-full h-52 object-cover"
        />

        <div className="absolute top-4 right-4 bg-cyan-600 text-white text-sm px-3 py-1 rounded-full">

          {course.progress || 0}% Complete

        </div>

      </div>

      {/* Content */}

      <div className="p-6">

        <h2 className="text-2xl font-bold">

          {course.title}

        </h2>

        <p className="text-gray-600 mt-3 line-clamp-3">

          {course.description}

        </p>

        {/* Progress */}

        <div className="mt-6">

          <div className="flex justify-between text-sm font-medium">

            <span>Course Progress</span>

            <span>{course.progress || 0}%</span>

          </div>

          <div className="mt-2 w-full h-3 rounded-full bg-gray-200">

            <div
              className="h-3 rounded-full bg-cyan-600"
              style={{
                width: `${course.progress || 0}%`,
              }}
            />

          </div>

        </div>

        {/* Course Info */}

        <div className="grid grid-cols-2 gap-4 mt-6">

          <div>

            <p className="text-gray-500 text-sm">

              Instructor

            </p>

            <p className="font-semibold">

              {course.instructor || "Future Learn"}

            </p>

          </div>

          <div>

            <p className="text-gray-500 text-sm">

              Duration

            </p>

            <p className="font-semibold">

              {course.duration || "Self Paced"}

            </p>

          </div>

        </div>

        {/* Buttons */}

        <div className="grid grid-cols-2 gap-3 mt-8">

          <Link href={`/learn/${course.id}`}>

            <button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-lg font-semibold">

              Continue

            </button>

          </Link>

          <Link href={`/course/${course.id}`}>

            <button className="w-full border border-cyan-600 text-cyan-600 hover:bg-cyan-50 py-3 rounded-lg font-semibold">

              Details

            </button>

          </Link>

        </div>

      </div>

    </div>
  );
}