import { db } from "../firebase";

import {

collection,

addDoc,

deleteDoc,

getDocs,

query,

where,

Timestamp,

doc,

} from "firebase/firestore";

const collectionRef=collection(db,"courseBookmarks");

export async function addBookmark(data:any){

return addDoc(collectionRef,{

...data,

createdAt:Timestamp.now(),

});

}

export async function getBookmarks(userId:string){

const q=query(

collectionRef,

where("userId","==",userId)

);

const snapshot=await getDocs(q);

return snapshot.docs.map(doc=>({

id:doc.id,

...doc.data(),

}));

}

export async function removeBookmark(id:string){

return deleteDoc(

doc(db,"courseBookmarks",id)

);

}