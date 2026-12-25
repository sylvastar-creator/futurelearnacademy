"use client";

export default function RecentActivity(){

const data=[

"Completed Lesson 4",

"Downloaded Notes",

"Passed Quiz",

"Received Badge",

];

return(

<div className="bg-white rounded-xl shadow-lg p-8">

<h2 className="text-2xl font-bold mb-6">

Recent Activity

</h2>

<div className="space-y-4">

{data.map((item,index)=>(

<div

key={index}

className="border rounded-lg p-4"

>

{item}

</div>

))}

</div>

</div>

);

}