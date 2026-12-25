"use client";

interface Props{

open:boolean;

title:string;

message:string;

onConfirm:()=>void;

onCancel:()=>void;

}

export default function EnrollmentDialogs({

open,

title,

message,

onConfirm,

onCancel,

}:Props){

if(!open) return null;

return(

<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

<div className="bg-white rounded-xl shadow-xl w-[450px] p-8">

<h2 className="text-2xl font-bold">

{title}

</h2>

<p className="mt-4">

{message}

</p>

<div className="flex justify-end gap-4 mt-8">

<button

onClick={onCancel}

className="border px-5 py-2 rounded-lg"

>

Cancel

</button>

<button

onClick={onConfirm}

className="bg-red-600 text-white px-5 py-2 rounded-lg"

>

Confirm

</button>

</div>

</div>

</div>

);

}