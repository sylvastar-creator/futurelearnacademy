"use client";

import Image from "next/image";

interface Props {
  user: any;
}

export default function ProfileHeader({ user }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-8 flex items-center gap-6">

      <Image
        src={user.photoURL || "/avatar.png"}
        alt="Profile"
        width={120}
        height={120}
        className="rounded-full border"
      />

      <div>

        <h1 className="text-4xl font-bold">
          {user.name}
        </h1>

        <p className="text-gray-600 mt-2">
          {user.email}
        </p>

        <p className="text-gray-500 mt-1">
          Student
        </p>

      </div>

    </div>
  );
}