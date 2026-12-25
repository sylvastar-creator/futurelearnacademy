"use client";

interface Props{

lesson:any;

}

export default function LessonPreview({

lesson,

}:Props){

if(!lesson)

return null;

return(

<div className="bg-white rounded-xl shadow-lg p-6 space-y-6">

<h2 className="text-2xl font-bold">

Lesson Preview

</h2>

<h3 className="text-xl font-semibold">

{lesson.title}

</h3>

<p>

{lesson.description}

</p>

{/* VIDEO */}

{lesson.lessonType==="video" &&

lesson.videoUrl &&(

<video

src={lesson.videoUrl}

controls

className="w-full rounded-lg"

/>

)}

{/* YOUTUBE */}

{lesson.lessonType==="youtube" &&

lesson.youtubeUrl &&(

<iframe

src={lesson.youtubeUrl}

className="w-full aspect-video rounded-lg"

allowFullScreen

/>

)}

{/* VIMEO */}

{lesson.lessonType==="vimeo" &&

lesson.vimeoUrl &&(

<iframe

src={lesson.vimeoUrl}

className="w-full aspect-video rounded-lg"

allowFullScreen

/>

)}

{/* PDF */}

{lesson.lessonType==="pdf" &&

lesson.pdfUrl &&(

<iframe

src={lesson.pdfUrl}

className="w-full h-[700px] rounded-lg"

/>

)}

{/* AUDIO */}

{lesson.lessonType==="audio" &&

lesson.audioUrl &&(

<audio

controls

className="w-full"

>

<source

src={lesson.audioUrl}

/>

</audio>

)}

{/* IMAGE */}

{lesson.lessonType==="image" &&

lesson.imageUrl &&(

<img

src={lesson.imageUrl}

className="rounded-lg w-full"

alt="Lesson"

/>

)}

{/* TEXT */}

{lesson.lessonType==="text" &&(

<div

className="prose max-w-none"

dangerouslySetInnerHTML={{

__html:

lesson.htmlContent ||

lesson.notes ||

"",

}}

/>

)}

{/* EXTERNAL */}

{lesson.lessonType==="external" &&

lesson.externalUrl &&(

<a

href={lesson.externalUrl}

target="_blank"

className="text-blue-600"

>

Open External Resource

</a>

)}

{/* TRANSCRIPT */}

{lesson.transcript &&(

<div>

<h4 className="font-bold">

Transcript

</h4>

<div className="border rounded p-4">

{lesson.transcript}

</div>

</div>

)}

{/* CAPTIONS */}

{lesson.captions &&(

<div>

<h4 className="font-bold">

Captions

</h4>

<div className="border rounded p-4">

{lesson.captions}

</div>

</div>

)}

{/* DOWNLOADS */}

{lesson.resources?.length>0&&(

<div>

<h4 className="font-bold mb-3">

Downloads

</h4>

<div className="space-y-2">

{lesson.resources.map(

(file:string,index:number)=>(

<a

key={index}

href={file}

target="_blank"

className="block text-blue-600"

>

Download Resource {index+1}

</a>

)

)}

</div>

</div>

)}

</div>

);

}