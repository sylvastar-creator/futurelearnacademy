import { db } from "../firebase";

import {

doc,

setDoc,

getDoc,

updateDoc,

serverTimestamp,

} from "firebase/firestore";

import { Student } from "@/types/student";


// Create Student Profile

export async function createStudent(student: Student) {

await setDoc(

doc(db, "students", student.uid),

{

...student,

createdAt: serverTimestamp(),

}

);

}


// Get Student

export async function getStudent(uid: string) {

const snap = await getDoc(

doc(db, "students", uid)

);

if (!snap.exists()) return null;

return {

id: snap.id,

...snap.data(),

};

}


// Update Student

export async function updateStudent(

uid: string,

data: Partial<Student>

) {

await updateDoc(

doc(db, "students", uid),

data

);

}