"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { auth } from "@/lib/firebase";

import {

enrollCourse,

isEnrolled,

} from "@/lib/firestore/enrollmentService";

interface Props{

courseId:string;

}

export default function EnrollButton({

courseId,

}:Props){

const [enrolled,setEnrolled]=useState(false);

const [loading,setLoading]=useState(true);

useEffect(()=>{

async function check(){

const user=auth.currentUser;

if(!user){

setLoading(false);

return;

}

const ok=await isEnrolled(

user.uid,

courseId

);

setEnrolled(ok);

setLoading(false);

}

check();

},[courseId]);

async function handleEnroll(){

const user=auth.currentUser;

if(!user){

alert("Please login");

return;

}

const ok=await enrollCourse(

user.uid,

courseId

);

if(ok){

setEnrolled(true);

alert("Successfully Enrolled!");

}

}

if(loading)

return null;

if(enrolled){

return(

<Link href={`/learn/${courseId}`}>

<button className="bg-green-600 text-white px-8 py-4 rounded-xl">

Continue Learning

</button>

</Link>

);

}

return(

<button

onClick={handleEnroll}

className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-4 rounded-xl"

>

Enroll Now

</button>

);

}