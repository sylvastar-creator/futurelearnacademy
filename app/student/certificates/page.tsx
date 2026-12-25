"use client";

import { useEffect, useState } from "react";

import { auth } from "@/lib/firebase";

import {
getStudentCertificates
}
from "@/lib/firestore/certificateService";

import Link from "next/link";

export default function CertificatesPage(){

const [certificates,setCertificates]=useState<any[]>([]);

useEffect(()=>{

async function load(){

const user=auth.currentUser;

if(!user) return;

const data=
await getStudentCertificates(user.uid);

setCertificates(data);

}

load();

},[]);

return(

<div className="max-w-6xl mx-auto p-10">

<h1 className="text-4xl font-bold mb-8">

My Certificates

</h1>

<div className="grid md:grid-cols-2 gap-6">

{certificates.map((certificate)=>(

<div

key={certificate.id}

className="bg-white rounded-xl shadow p-6"

>

<h2 className="text-2xl font-bold">

{certificate.courseName}

</h2>

<p className="text-gray-500 mt-3">

Certificate No

</p>

<p className="font-semibold">

{certificate.certificateNo}

</p>

<Link

href={`/certificate/${certificate.id}`}

className="inline-block mt-6 bg-green-600 text-white px-6 py-3 rounded"

>

View Certificate

</Link>

</div>

))}

</div>

</div>

);

}