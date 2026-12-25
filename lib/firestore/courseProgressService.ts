import { db } from "../firebase";

import {

collection,

doc,

setDoc,

updateDoc,

getDoc,

query,

where,

getDocs,

Timestamp,

} from "firebase/firestore";

const collectionRef = collection(db,"courseProgress");

export async function updateCourseProgress(data:any){

const id=`${data.userId}_${data.lessonId}`;

await setDoc(

doc(db,"courseProgress",id),

{

...data,

updatedAt:Timestamp.now(),

},

{merge:true}

);

}

export async function getLessonProgress(

userId:string,

lessonId:string

){

const snap=await getDoc(

doc(

db,

"courseProgress",

`${userId}_${lessonId}`

)

);

if(!snap.exists()) return null;

return{

id:snap.id,

...snap.data(),

};

}

export async function getCourseProgress(

userId:string,

courseId:string

){

const q=query(

collectionRef,

where("userId","==",userId),

where("courseId","==",courseId)

);

const snapshot=await getDocs(q);

return snapshot.docs.map(doc=>({

id:doc.id,

...doc.data(),

}));

}