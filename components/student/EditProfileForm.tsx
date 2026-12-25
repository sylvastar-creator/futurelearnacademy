"use client";

import { useState } from "react";

interface Props {
  user: any;
}

export default function EditProfileForm({ user }: Props) {

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone || "");

  function saveProfile() {

    alert("Profile Updated Successfully");

    // Firebase update will be added later
  }

  return (

    <div className="bg-white rounded-xl shadow p-8">

      <h2 className="text-2xl font-bold mb-6">

        Edit Profile

      </h2>

      <div className="space-y-5">

        <input
          className="w-full border rounded-lg p-3"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          placeholder="Full Name"
        />

        <input
          className="w-full border rounded-lg p-3"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
          placeholder="Phone Number"
        />

        <button
          onClick={saveProfile}
          className="bg-cyan-600 text-white px-6 py-3 rounded-lg hover:bg-cyan-700"
        >

          Save Changes

        </button>

      </div>

    </div>

  );

}