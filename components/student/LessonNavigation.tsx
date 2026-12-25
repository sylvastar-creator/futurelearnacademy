"use client";

import Link from "next/link";

interface Props{

courseId:string;

previousLesson?:string;

nextLesson?:string;

}

export default function LessonNavigation({

courseId,

previousLesson,

nextLesson,

}:Props){

return(

<div className="flex justify-between mt-10">

<div>

{previousLesson&&(

<Link

href={`/student/course/${courseId}/lesson/${previousLesson}`}

className="bg-gray-300 px-5 py-3 rounded"

>

← Previous Lesson

</Link>

)}

</div>

<div>

{nextLesson&&(

<Link

href={`/student/course/${courseId}/lesson/${nextLesson}`}

className="bg-cyan-600 text-white px-5 py-3 rounded"

>

Next Lesson →

</Link>

)}

</div>

</div>

);

}