"use client";

import { useEffect, useMemo, useState } from "react";

import Link from "next/link";

import EnrollmentTable from "@/components/admin/enrollments/EnrollmentTable";
import EnrollmentFilters from "@/components/admin/enrollments/EnrollmentFilters";
import EnrollmentStatistics from "@/components/admin/enrollments/EnrollmentStatistics";
import EnrollmentBulkActions from "@/components/admin/enrollments/EnrollmentBulkActions";

import {

getEnrollments,
deleteEnrollment,

} from "@/lib/firestore/enrollmentService";

export default function EnrollmentPage(){

const [enrollments,setEnrollments]=useState<any[]>([]);

const [search,setSearch]=useState("");

const [status,setStatus]=useState("");

const [payment,setPayment]=useState("");

const [selected,setSelected]=useState<string[]>([]);

useEffect(()=>{

load();

},[]);

async function load(){

const data=await getEnrollments();

setEnrollments(data);

}

const filtered=useMemo(()=>{

return enrollments.filter((e)=>{

const text=(

e.studentName+

e.courseTitle

).toLowerCase();

const matchesSearch=text.includes(

search.toLowerCase()

);

const matchesStatus=

!status ||

e.status===status;

const matchesPayment=

!payment ||

e.paymentStatus===payment;

return(

matchesSearch &&

matchesStatus &&

matchesPayment

);

});

},[

enrollments,

search,

status,

payment

]);

async function remove(id:string){

if(!confirm("Delete Enrollment?")) return;

await deleteEnrollment(id);

load();

}

return(

<div className="space-y-6">

<div className="flex justify-between">

<div>

<h1 className="text-3xl font-bold">

Enrollment Management

</h1>

<p className="text-gray-500">

Manage all course enrollments

</p>

</div>

<div className="flex gap-3">

<Link

href="/admin/enrollments/new"

className="bg-cyan-600 text-white px-5 py-3 rounded-lg"

>

New Enrollment

</Link>

</div>

</div>

<EnrollmentStatistics/>

<EnrollmentFilters

search={search}

setSearch={setSearch}

status={status}

setStatus={setStatus}

payment={payment}

setPayment={setPayment}

/>

<EnrollmentBulkActions

selected={selected.length}

onDelete={()=>{}}

onActivate={()=>{}}

onExport={()=>{}}

/>

<EnrollmentTable

enrollments={filtered}

selected={selected}

setSelected={setSelected}

onDelete={remove}

/>

</div>

);

}