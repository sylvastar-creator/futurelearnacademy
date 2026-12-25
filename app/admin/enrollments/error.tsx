"use client";

export default function Error({

reset,

}:{

reset:()=>void;

}){

return(

<div className="p-10 text-center">

<h1 className="text-4xl font-bold">

Enrollment Error

</h1>

<p className="mt-4">

Something went wrong.

</p>

<button

onClick={reset}

className="mt-6 bg-cyan-600 text-white px-6 py-3 rounded"

>

Retry

</button>

</div>

);

}