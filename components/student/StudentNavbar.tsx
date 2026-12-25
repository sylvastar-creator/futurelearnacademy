"use client";

import Link from "next/link";

export default function StudentNavbar() {
  return (
    <header className="bg-white shadow-md px-8 py-4 flex justify-between items-center">

      <div>
        <h1 className="text-3xl font-bold text-cyan-700">
          Student Dashboard
        </h1>

        <p className="text-gray-500 text-sm">
          Welcome back to Future Learn Academy
        </p>
      </div>

      <div className="flex items-center gap-5">

        <Link
          href="/courses"
          className="text-gray-700 hover:text-cyan-600"
        >
          Browse Courses
        </Link>

        <Link
          href="/"
          className="text-gray-700 hover:text-cyan-600"
        >
          Home
        </Link>

        <div className="w-11 h-11 rounded-full bg-cyan-600 text-white flex items-center justify-center font-bold text-lg">
          S
        </div>
        <Link href="/student/results">
    Results
</Link>

      </div>

    </header>
  );
}