import { db } from "../firebase";

import {

collection,

addDoc,

getDocs,

getDoc,

updateDoc,

deleteDoc,

doc,

Timestamp,

query,

orderBy,

} from "firebase/firestore";

const categoryCollection = collection(
db,
"courseCategories"
);

// Create

export async function createCategory(data:any){

return await addDoc(

categoryCollection,

{

...data,

createdAt:Timestamp.now(),

}

);

}

// Get All

export async function getCategories(){

const q=query(

categoryCollection,

orderBy("sortOrder")

);

const snapshot=await getDocs(q);

return snapshot.docs.map(doc=>({

id:doc.id,

...doc.data(),

}));

}

// Get One

export async function getCategory(id:string){

const snap=await getDoc(

doc(db,"courseCategories",id)

);

if(!snap.exists()) return null;

return{

id:snap.id,

...snap.data(),

};

}

// Update

export async function updateCategory(

id:string,

data:any

){

return await updateDoc(

doc(db,"courseCategories",id),

data

);

}

// Delete

export async function deleteCategory(id:string){

return await deleteDoc(

doc(db,"courseCategories",id)

);

}