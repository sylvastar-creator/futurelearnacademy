"use client";

export default function StudentAnalytics(){

return(

<div className="bg-white rounded-xl shadow-lg p-8">

<h2 className="text-2xl font-bold mb-8">

Learning Analytics

</h2>

<div className="grid grid-cols-2 gap-6">

<Box

title="Study Hours"

value="142 Hrs"

/>

<Box

title="Lessons Completed"

value="248"

/>

<Box

title="Quiz Accuracy"

value="91%"

/>

<Box

title="Assignments"

value="34"

/>

</div>

</div>

);

}

function Box({

title,

value,

}:{

title:string;

value:string;

}){

return(

<div className="border rounded-xl p-6 text-center">

<div className="text-gray-500">

{title}

</div>

<div className="text-4xl font-bold mt-4 text-cyan-700">

{value}

</div>

</div>

);

}