import { db } from "../firebase";

import {
collection,
addDoc,
getDocs,
query,
where,
Timestamp
} from "firebase/firestore";


// Save Submission

export async function addSubmission(
data:any
){

return await addDoc(
collection(db,"submissions"),
{

...data,

submittedAt:
Timestamp.now(),

status:"Submitted"

}

);

}



// Get Student Submission

export async function getStudentSubmission(
studentId:string,
assignmentId:string
){

const q=query(

collection(db,"submissions"),

where(
"studentId",
"==",
studentId
),

where(
"assignmentId",
"==",
assignmentId
)

);


const snapshot=
await getDocs(q);


return snapshot.docs.map(doc=>({

id:doc.id,

...doc.data()

}));

}