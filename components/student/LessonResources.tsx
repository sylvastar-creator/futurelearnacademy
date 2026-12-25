"use client";

interface Props{

resources:string[];

}

export default function LessonResources({

resources,

}:Props){

return(

<div>

<h2 className="text-xl font-bold mb-5">

Downloads

</h2>

<div className="space-y-3">

{resources?.map((file,index)=>(

<a

key={index}

href={file}

target="_blank"

className="block border rounded-lg p-3 hover:bg-gray-50"

>

📄 Resource {index+1}

</a>

))}

</div>

</div>

);

}