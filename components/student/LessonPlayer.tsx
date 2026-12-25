"use client";

interface Props{

lesson:any;

}

export default function LessonPlayer({

lesson,

}:Props){

if(!lesson) return null;

return(

<div className="space-y-6">

{/* VIDEO */}

{lesson.lessonType==="video"&&lesson.videoUrl&&(

<video

src={lesson.videoUrl}

controls

controlsList="nodownload"

className="w-full rounded-xl"

/>

)}

{/* YOUTUBE */}

{lesson.lessonType==="youtube"&&lesson.youtubeUrl&&(

<iframe

src={lesson.youtubeUrl}

className="w-full aspect-video rounded-xl"

allowFullScreen

/>

)}

{/* PDF */}

{lesson.lessonType==="pdf"&&lesson.pdfUrl&&(

<iframe

src={lesson.pdfUrl}

className="w-full h-[700px]"

/>

)}

{/* TEXT */}

{lesson.lessonType==="text"&&(

<div

className="prose max-w-none"

dangerouslySetInnerHTML={{

__html:lesson.notes||

lesson.htmlContent||

"",

}}

/>

)}

</div>

);

}