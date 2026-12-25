"use client";

import Link from "next/link";

interface Props{

courseId:string;

currentLesson:string;

lessons:any[];

}

export default function LessonSidebar({

courseId,

currentLesson,

lessons,

}:Props){

return(

<div className="bg-white shadow rounded-xl p-5">

<h2 className="font-bold text-xl mb-5">

Course Content

</h2>

<div className="space-y-2">

{lessons.map((lesson)=>(

<Link

key={lesson.id}

href={`/student/course/${courseId}/lesson/${lesson.id}`}

className={`block p-3 rounded

${lesson.id===currentLesson

?"bg-cyan-600 text-white"

:"hover:bg-gray-100"

}`}

>

{lesson.order}. {lesson.title}

</Link>

))}

</div>

</div>

);

}