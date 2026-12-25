"use client";

interface TimelineEvent {

    title:string;

    date:string;

    color?:string;

}

interface Props{

events:TimelineEvent[];

}

export default function EnrollmentTimeline({

events,

}:Props){

return(

<div className="bg-white rounded-xl shadow-lg p-6">

<h2 className="text-2xl font-bold mb-8">

Enrollment Timeline

</h2>

<div className="space-y-6">

{events.map((event,index)=>(

<div

key={index}

className="flex gap-4"

>

<div

className={`w-4 h-4 rounded-full mt-2 ${event.color || "bg-cyan-600"}`}

/>

<div>

<h3 className="font-semibold">

{event.title}

</h3>

<p className="text-gray-500">

{event.date}

</p>

</div>

</div>

))}

</div>

</div>

);

}