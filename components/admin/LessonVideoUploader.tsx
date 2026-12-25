"use client";

import { useState } from "react";

import {

getStorage,

ref,

uploadBytesResumable,

getDownloadURL,

} from "firebase/storage";

interface Props{

value?:string;

onChange:(url:string)=>void;

}

export default function LessonVideoUploader({

value,

onChange,

}:Props){

const [progress,setProgress]=useState(0);

const [uploading,setUploading]=useState(false);

async function upload(file:File){

setUploading(true);

const storage=getStorage();

const storageRef=ref(

storage,

`course-videos/${Date.now()}-${file.name}`

);

const task=uploadBytesResumable(

storageRef,

file

);

task.on(

"state_changed",

(snapshot)=>{

const percent=Math.round(

(snapshot.bytesTransferred/

snapshot.totalBytes)*100

);

setProgress(percent);

},

(error)=>{

console.error(error);

setUploading(false);

},

async()=>{

const url=await getDownloadURL(

task.snapshot.ref

);

onChange(url);

setUploading(false);

}

);

}

return(

<div className="space-y-4">

<input

type="file"

accept="video/*"

onChange={(e)=>{

if(e.target.files?.length)

upload(e.target.files[0]);

}}

/>

{uploading && (

<div>

<div>

Uploading...

{progress}%

</div>

<progress

value={progress}

max={100}

className="w-full"

/>

</div>

)}

{value && (

<video

src={value}

controls

className="w-full rounded-lg"

/>

)}

</div>

);

}