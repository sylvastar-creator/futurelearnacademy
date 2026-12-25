"use client";

export default function ProfileDetails({

profile,

}: any) {

return (

<div className="space-y-3">

<p>

<strong>Name:</strong>

{profile?.name}

</p>

<p>

<strong>Email:</strong>

{profile?.email}

</p>

<p>

<strong>Phone:</strong>

{profile?.phone}

</p>

</div>

);

}