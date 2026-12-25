"use client";

export default function ProfileStatistics({

courses,

exams,

certificates,

}: any) {

return (

<div className="grid grid-cols-3 gap-4">

<div className="bg-white shadow rounded-xl p-4">

Courses

<br />

{courses}

</div>

<div className="bg-white shadow rounded-xl p-4">

Exams

<br />

{exams}

</div>

<div className="bg-white shadow rounded-xl p-4">

Certificates

<br />

{certificates}

</div>

</div>

);

}