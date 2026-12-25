"use client";

import { useEffect, useState } from "react";

import { getExams } from "@/lib/firestore/examService";

import ExamCard from "@/components/student/ExamCard";

export default function StudentExamsPage(){

const [exams,setExams]=useState<any[]>([]);

useEffect(()=>{

load();

},[]);

async function load(){

const data=await getExams();

setExams(data);

}

return(

<div className="max-w-7xl mx-auto p-8">

<h1 className="text-4xl font-bold mb-8">

Available Exams

</h1>

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

{exams.map((exam)=>(

<ExamCard

key={exam.id}

exam={exam}

/>

))}

</div>

</div>

);

}