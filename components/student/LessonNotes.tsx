"use client";

interface Props{

notes:string;

}

export default function LessonNotes({

notes,

}:Props){

return(

<div className="bg-yellow-50 rounded-xl p-6">

<h2 className="text-xl font-bold mb-4">

Lesson Notes

</h2>

<div className="whitespace-pre-wrap">

{notes}

</div>

</div>

);

}