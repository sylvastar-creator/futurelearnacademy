"use client";

import EnrollmentForm from "@/components/admin/enrollments/EnrollmentForm";

export default function NewEnrollment(){

return(

<div className="space-y-6">

<h1 className="text-3xl font-bold">

Create Enrollment

</h1>

<EnrollmentForm/>

</div>

);

}