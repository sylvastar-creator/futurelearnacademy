"use client";

import Link from "next/link";

export default function ExamCard({

exam,

}:any){

return(

<div className="bg-white rounded-xl shadow p-6">

<h2 className="text-2xl font-bold">

{exam.title}

</h2>

<p className="text-gray-600 mt-2">

{exam.description}

</p>

<div className="mt-4 space-y-2">

<p>

Duration : {exam.duration} mins

</p>

<p>

Questions : {exam.totalQuestions}

</p>

<p>

Passing : {exam.passingMarks}

</p>

</div>

<Link

href={`/exam/${exam.id}`}

className="inline-block mt-6 bg-cyan-600 text-white px-6 py-3 rounded-lg"

>

Start Exam

</Link>

</div>

);

}