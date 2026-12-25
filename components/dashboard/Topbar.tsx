"use client";

import { auth } from "@/lib/firebase";

export default function Topbar() {
  return (
    <header className="bg-white shadow p-6 flex justify-between items-center">

      <div>
        <h1 className="text-3xl font-bold">
          Student Dashboard
        </h1>

        <p className="text-gray-500">
          Welcome back,
          <span className="font-semibold ml-1">
            {auth.currentUser?.displayName || "Student"}
          </span>
        </p>
      </div>

    </header>
  );
}