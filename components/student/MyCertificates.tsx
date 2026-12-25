"use client";

import Link from "next/link";

export default function MyCertificates(){

return(

<div className="bg-white rounded-xl shadow-lg p-8">

<div className="flex justify-between items-center">

<h2 className="text-2xl font-bold">

My Certificates

</h2>

<Link

href="/student/certificates"

className="text-cyan-700"

>

View All

</Link>

</div>

<div className="mt-6 text-gray-500">

Certificates earned after successful course completion will appear here.

</div>

</div>

);

}