"use client";

export default function LearningCalendar(){

const events=[

{
date:"Tomorrow",
title:"Python Quiz",
},

{
date:"2 Days",
title:"AI Assignment",
},

{
date:"Next Week",
title:"Machine Learning Project",
},

];

return(

<div className="bg-white rounded-xl shadow-lg p-8">

<h2 className="text-2xl font-bold mb-8">

Learning Calendar

</h2>

<div className="space-y-6">

{events.map((event,index)=>(

<div

key={index}

className="border-l-4 border-cyan-600 pl-5"

>

<div className="font-semibold">

{event.title}

</div>

<div className="text-gray-500">

{event.date}

</div>

</div>

))}

</div>

</div>

);

}