"use client";

import Link from "next/link";

import { deleteExam } from "@/lib/firestore/examService";

export default function ExamCard({
  exam,
}: {
  exam:any;
}) {

async function remove(){

if(!confirm("Delete Exam?")) return;

await deleteExam(exam.id);

location.reload();

}

return(

<div className="bg-white rounded-xl shadow p-6">

<h2 className="text-xl font-bold">

{exam.title}

</h2>

<p className="text-gray-600 mt-3">

{exam.description}

</p>

<div className="flex gap-3 mt-8">

<Link

href={`/admin/exams/edit/${exam.id}`}

className="bg-blue-600 text-white px-4 py-2 rounded"

>

Edit

</Link>

<Link

href={`/admin/exams/questions/${exam.id}`}

className="bg-green-600 text-white px-4 py-2 rounded"

>

Questions

</Link>

<button

onClick={remove}

className="bg-red-600 text-white px-4 py-2 rounded"

>

Delete

</button>

</div>

</div>

);

}