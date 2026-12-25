"use client";

export default function ExamProgress({

total,

current,

review,

answered,

}:{

total:number;

current:number;

review:string[];

answered:number;

}){

return(

<div className="bg-white shadow rounded-xl p-6">

<div className="flex justify-between">

<div>Total : {total}</div>

<div>Answered : {answered}</div>

<div>Review : {review.length}</div>

</div>

<div className="w-full bg-gray-200 h-3 rounded mt-4">

<div

className="bg-cyan-600 h-3 rounded"

style={{

width:`${((current+1)/total)*100}%`

}}

>

</div>

</div>

</div>

);

}