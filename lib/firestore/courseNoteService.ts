import { db } from "../firebase";

import {

collection,

addDoc,

updateDoc,

deleteDoc,

doc,

query,

where,

getDocs,

Timestamp,

} from "firebase/firestore";

const notesCollection=collection(db,"courseNotes");

export async function saveNote(data:any){

return addDoc(notesCollection,{

...data,

createdAt:Timestamp.now(),

});

}

export async function updateNote(

id:string,

data:any

){

return updateDoc(

doc(db,"courseNotes",id),

{

...data,

updatedAt:Timestamp.now(),

}

);

}

export async function deleteNote(

id:string

){

return deleteDoc(

doc(db,"courseNotes",id)

);

}

export async function getLessonNotes(

userId:string,

lessonId:string

){

const q=query(

notesCollection,

where("userId","==",userId),

where("lessonId","==",lessonId)

);

const snapshot=await getDocs(q);

return snapshot.docs.map(doc=>({

id:doc.id,

...doc.data(),

}));

}