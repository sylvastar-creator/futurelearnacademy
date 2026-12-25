"use client";

import {useEffect,useState} from "react";

import {useParams} from "next/navigation";

import EnrollmentForm from "@/components/admin/enrollments/EnrollmentForm";

import {

getEnrollment,

} from "@/lib/firestore/enrollmentService";

export default function EditEnrollment(){

const {id}=useParams();

const [enrollment,setEnrollment]=useState<any>();

useEffect(()=>{

load();

},[]);

async function load(){

const data=await getEnrollment(id as string);

setEnrollment(data);

}

if(!enrollment){

return<div>Loading...</div>;

}

return(

<div className="space-y-6">

<h1 className="text-3xl font-bold">

Edit Enrollment

</h1>

<EnrollmentForm

enrollment={enrollment}

/>

</div>

);

}