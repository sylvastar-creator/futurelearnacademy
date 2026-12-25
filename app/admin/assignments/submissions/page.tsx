"use client";

import { useEffect, useState } from "react";
import {
collection,
getDocs,
doc,
updateDoc
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export default function AssignmentSubmissions(){

const [subs,setSubs]=useState<any[]>([]);

useEffect(()=>{

load();

},[]);

async function load(){

const snapshot=await getDocs(collection(db,"submissions"));

setSubs(snapshot.docs.map(doc=>({

id:doc.id,

...doc.data()

})));

}

async function save(sub:any){

await updateDoc(doc(db,"submissions",sub.id),{

marks:sub.marks,

feedback:sub.feedback,

status:"Reviewed"

});

alert("Evaluation Saved");

}

return(

<div className="max-w-6xl mx-auto p-8">

<h1 className="text-3xl font-bold mb-8">

Student Assignment Evaluation

</h1>

<table className="w-full border">

<thead className="bg-gray-200">

<tr>

<th className="p-3">Student</th>

<th>Assignment</th>

<th>Marks</th>

<th>Feedback</th>

<th>Status</th>

<th></th>

</tr>

</thead>

<tbody>

{subs.map((sub,index)=>(

<tr key={sub.id} className="border-t">

<td className="p-3">

{sub.studentName}

</td>

<td>

{sub.assignmentTitle}

</td>

<td>

<input

className="border p-2 w-20"

defaultValue={sub.marks || ""}

onChange={(e)=>

subs[index].marks=e.target.value

}

/>

</td>

<td>

<input

className="border p-2 w-72"

defaultValue={sub.feedback || ""}

onChange={(e)=>

subs[index].feedback=e.target.value

}

/>

</td>

<td>

{sub.status || "Pending"}

</td>

<td>

<button

className="bg-cyan-600 text-white px-4 py-2 rounded"

onClick={()=>save(subs[index])}

>

Save

</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

);

}