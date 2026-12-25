"use client";

import { useEffect, useState } from "react";

import { auth } from "@/lib/firebase";

import {

getStudent,

updateStudent,

} from "@/lib/firestore/studentService";

export default function ProfileForm() {

const [loading, setLoading] = useState(true);

const [form, setForm] = useState({

name: "",

email: "",

phone: "",

city: "",

country: "",

bio: "",

});

useEffect(() => {

async function loadProfile() {

const user = auth.currentUser;

if (!user) return;

const profile = await getStudent(user.uid);

if (profile) {

setForm({

name: profile.name || "",

email: profile.email || "",

phone: profile.phone || "",

city: profile.city || "",

country: profile.country || "",

bio: profile.bio || "",

});

}

setLoading(false);

}

loadProfile();

}, []);

function handleChange(

e: React.ChangeEvent<

HTMLInputElement |

HTMLTextAreaElement

>

) {

setForm({

...form,

[e.target.name]: e.target.value,

});

}

async function saveProfile() {

const user = auth.currentUser;

if (!user) return;

await updateStudent(user.uid, form);

alert("Profile Updated");

}

if (loading)

return <div>Loading...</div>;

return (

<div className="bg-white rounded-xl shadow p-8">

<h2 className="text-2xl font-bold mb-8">

Personal Information

</h2>

<div className="grid md:grid-cols-2 gap-6">

<input

name="name"

value={form.name}

onChange={handleChange}

placeholder="Name"

className="border rounded-lg p-3"

/>

<input

name="email"

value={form.email}

onChange={handleChange}

placeholder="Email"

className="border rounded-lg p-3"

/>

<input

name="phone"

value={form.phone}

onChange={handleChange}

placeholder="Phone"

className="border rounded-lg p-3"

/>

<input

name="city"

value={form.city}

onChange={handleChange}

placeholder="City"

className="border rounded-lg p-3"

/>

<input

name="country"

value={form.country}

onChange={handleChange}

placeholder="Country"

className="border rounded-lg p-3"/>

</div>

<textarea

name="bio"

rows={5}

value={form.bio}

onChange={handleChange}

className="border rounded-lg p-3 mt-6 w-full"

/>

<button

onClick={saveProfile}

className="mt-6 bg-cyan-600 text-white px-8 py-3 rounded-lg"

>

Save Profile

</button>

</div>

);

}