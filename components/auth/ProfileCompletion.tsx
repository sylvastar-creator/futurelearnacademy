"use client";

export default function ProfileCompletion({

percentage,

}: any) {

return (

<div>

<p>

Profile Completion

</p>

<div className="w-full bg-gray-200 rounded">

<div

className="bg-green-500 h-3 rounded"

style={{

width: `${percentage}%`,

}}

></div>

</div>

<p>{percentage}%</p>

</div>

);

}