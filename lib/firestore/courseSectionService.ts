import { db } from "../firebase";

import {

collection,

addDoc,

getDocs,

getDoc,

updateDoc,

deleteDoc,

doc,

query,

where,

orderBy,

Timestamp,

} from "firebase/firestore";

const sectionCollection =
collection(db,"courseSections");

// Create

export async function createSection(data:any){

return await addDoc(

sectionCollection,

{

...data,

createdAt:Timestamp.now(),

}

);

}

// Get Sections

export async function getSections(

courseId:string

){

const q=query(

sectionCollection,

where("courseId","==",courseId),

orderBy("order")

);

const snapshot=await getDocs(q);

return snapshot.docs.map(doc=>({

id:doc.id,

...doc.data(),

}));

}

// Get One

export async function getSection(id:string){

const snap=await getDoc(

doc(db,"courseSections",id)

);

if(!snap.exists()) return null;

return{

id:snap.id,

...snap.data(),

};

}

// Update

export async function updateSection(

id:string,

data:any

){

return await updateDoc(

doc(db,"courseSections",id),

data

);

}

// Delete

export async function deleteSection(id:string){

return await deleteDoc(

doc(db,"courseSections",id)

);

}