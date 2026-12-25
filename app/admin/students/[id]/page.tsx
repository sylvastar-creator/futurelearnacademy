"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import StudentProfileCard from "@/components/admin/StudentProfileCard";

import { getStudent } from "@/lib/firestore/studentService";

export default function StudentDetailsPage(){

const params=useParams();

const id=params.id as string;

const [student,setStudent]=useState<any>();

useEffect(()=>{

load();

},[]);

async function load(){

const data=await getStudent(id);

setStudent(data);

}

if(!student){

return<div className="p-8">Loading...</div>;

}

return(

<div className="p-8">

<StudentProfileCard

student={student}

/>

</div>

);

}