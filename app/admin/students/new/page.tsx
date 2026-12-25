"use client";

import StudentForm from "@/components/admin/StudentForm";

export default function NewStudentPage(){

return(

<div className="p-8">

<h1 className="text-3xl font-bold mb-6">

New Student

</h1>

<StudentForm/>

</div>

);

}