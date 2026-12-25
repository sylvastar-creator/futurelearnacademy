"use client";

import { useRouter,useParams } from "next/navigation";

import CourseLessonForm from "@/components/admin/CourseLessonForm";

import {

createLesson,

} from "@/lib/firestore/courseLessonService";

export default function AddLessonPage(){

const router=useRouter();

const params=useParams();

const courseId=params.id as string;

const sectionId=params.sectionId as string;

async function save(data:any){

await createLesson({

...data,

courseId,

sectionId,

});

router.push(

`/admin/courses/${courseId}/sections/${sectionId}/lessons`

);

}

return(

<div className="max-w-6xl mx-auto p-8">

<h1 className="text-3xl font-bold mb-8">

Create Lesson

</h1>

<CourseLessonForm

onSubmit={save}

/>

</div>

);

}