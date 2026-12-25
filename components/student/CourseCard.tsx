"use client";

import Image from "next/image";
import Link from "next/link";

interface Props {

    course:any;

}

export default function CourseCard({

course,

}:Props){

return(

<div className="border rounded-xl overflow-hidden shadow hover:shadow-xl transition">

<div className="relative h-52">

<Image

src={course.thumbnail || "/placeholder.jpg"}

fill

alt={course.title}

className="object-cover"

/>

</div>

<div className="p-5">

<h3 className="font-bold text-lg">

{course.title}

</h3>

<p className="text-gray-500 mt-2 line-clamp-2">

{course.description}

</p>

<div className="mt-5">

<div className="w-full h-3 rounded-full bg-gray-200">

<div

className="h-3 rounded-full bg-cyan-600"

style={{

width:`${course.progress || 0}%`

}}

/>

</div>

<p className="mt-2 text-sm">

{course.progress || 0}% Completed

</p>

</div>

<Link

href={`/learn/${course.id}`}

>

<button

className="mt-5 w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-lg"

>

Continue Learning

</button>

</Link>

</div>

</div>

);

}