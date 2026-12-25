import { db } from "@/lib/firebase";

import {
addDoc,
collection,
deleteDoc,
doc,
getDoc,
getDocs,
query,
updateDoc,
where,
Timestamp,
} from "firebase/firestore";

const COLLECTION="videoAssets";

export async function createVideoAsset(data:any){

return addDoc(
collection(db,COLLECTION),
{
...data,
createdAt:Timestamp.now(),
updatedAt:Timestamp.now(),
}
);

}

export async function getLessonVideos(lessonId:string){

const q=query(

collection(db,COLLECTION),

where("lessonId","==",lessonId)

);

const snap=await getDocs(q);

return snap.docs.map(d=>({

id:d.id,

...d.data(),

}));

}

export async function getVideo(id:string){

const snap=await getDoc(

doc(db,COLLECTION,id)

);

if(!snap.exists()) return null;

return{

id:snap.id,

...snap.data(),

};

}

export async function updateVideo(

id:string,

data:any

){

return updateDoc(

doc(db,COLLECTION,id),

{

...data,

updatedAt:Timestamp.now(),

}

);

}

export async function deleteVideo(id:string){

return deleteDoc(

doc(db,COLLECTION,id)

);

}