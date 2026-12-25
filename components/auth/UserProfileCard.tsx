"use client";

export default function UserProfileCard({

profile,

}: any) {

return (

<div className="bg-white rounded-xl shadow p-6">

<h2 className="text-xl font-bold">

{profile?.name}

</h2>

<p>{profile?.email}</p>

<p>{profile?.role}</p>

</div>

);

}