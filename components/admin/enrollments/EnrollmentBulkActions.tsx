"use client";

interface Props{

selected:number;

onDelete:()=>void;

onActivate:()=>void;

onExport:()=>void;

}

export default function EnrollmentBulkActions({

selected,

onDelete,

onActivate,

onExport,

}:Props){

if(selected===0) return null;

return(

<div className="bg-cyan-50 border rounded-xl p-5 flex justify-between items-center">

<div>

<strong>{selected}</strong> Enrollments Selected

</div>

<div className="flex gap-3">

<button

onClick={onActivate}

className="bg-green-600 text-white px-5 py-2 rounded"

>

Activate

</button>

<button

onClick={onExport}

className="bg-blue-600 text-white px-5 py-2 rounded"

>

Export

</button>

<button

onClick={onDelete}

className="bg-red-600 text-white px-5 py-2 rounded"

>

Delete

</button>

</div>

</div>

);

}