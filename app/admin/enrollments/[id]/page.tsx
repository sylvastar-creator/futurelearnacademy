"use client";

import {useEffect,useState} from "react";

import {useParams} from "next/navigation";

import {

getEnrollment,

} from "@/lib/firestore/enrollmentService";

import EnrollmentPayments from "@/components/admin/enrollments/EnrollmentPayments";

import EnrollmentTimeline from "@/components/admin/enrollments/EnrollmentTimeline";

export default function EnrollmentDetails(){

const {id}=useParams();

const [data,setData]=useState<any>();

useEffect(()=>{

load();

},[]);

async function load(){

const e=await getEnrollment(id as string);

setData(e);

}

if(!data){

return<div>Loading...</div>;

}

return(

<div className="space-y-6">

<h1 className="text-3xl font-bold">

Enrollment Details

</h1>

<EnrollmentPayments

amount={data.amountPaid}

status={data.paymentStatus}

coupon={data.couponCode}

discount={data.discount}

/>

<EnrollmentTimeline

events={[

{

title:"Enrollment Created",

date:"Today",

},

{

title:"Payment Completed",

date:"Today",

},

]}

/>

</div>

);

}