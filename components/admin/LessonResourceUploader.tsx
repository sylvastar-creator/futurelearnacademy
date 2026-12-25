"use client";

import { useState } from "react";

import {

getStorage,

ref,

uploadBytesResumable,

getDownloadURL,

} from "firebase/storage";

interface Props{

resources:string[];

onChange:(files:string[])=>void;

}

export default function LessonResourceUploader({

resources,

onChange,

}:Props){

const [progress,setProgress]=useState(0);

const [uploading,setUploading]=useState(false);

async function upload(file:File){

setUploading(true);

const storage=getStorage();

const storageRef=ref(

storage,

`course-resources/${Date.now()}-${file.name}`

);

const task=uploadBytesResumable(

storageRef,

file

);

task.on(

"state_changed",

(snapshot)=>{

setProgress(

Math.round(

(snapshot.bytesTransferred/

snapshot.totalBytes)*100

)

);

},

(error)=>{

console.error(error);

setUploading(false);

},

async()=>{

const url=await getDownloadURL(

task.snapshot.ref

);

onChange([

...resources,

url,

]);

setUploading(false);

}

);

}

function remove(index:number){

const files=[...resources];

files.splice(index,1);

onChange(files);

}

return(

<div className="space-y-4">

<input

type="file"

accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.zip,.rar,.jpg,.jpeg,.png,.mp3,.wav"

onChange={(e)=>{

if(e.target.files?.length)

upload(e.target.files[0]);

}}

/>

{uploading &&(

<div>

Uploading...

{progress}%

<progress

value={progress}

max={100}

className="w-full"

/>

</div>

)}

<div className="space-y-2">

{resources.map((file,index)=>(

<div

key={index}

className="flex justify-between border rounded p-3"

>

<a

href={file}

target="_blank"

className="text-blue-600"

>

Resource {index+1}

</a>

<button

type="button"

onClick={()=>remove(index)}

className="text-red-600"

>

Delete

</button>

</div>

))}

</div>

</div>

);

}