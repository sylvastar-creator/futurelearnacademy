"use client";

import ContinueLearning from "./ContinueLearning";
import LearningStatistics from "./LearningStatistics";
import MyCertificates from "./MyCertificates";

interface Props {
    student:any;
}

export default function StudentDashboard({

student,

}:Props){

return(

<div className="space-y-8">

{/* Welcome */}

<div className="rounded-xl bg-gradient-to-r from-cyan-600 to-blue-700 text-white p-8">

<h1 className="text-4xl font-bold">

Welcome,

{student.fullName}

</h1>

<p className="mt-3 opacity-90">

Continue your learning journey.

</p>

</div>

{/* Statistics */}

<LearningStatistics

student={student}

/>

{/* Continue */}

<ContinueLearning/>

{/* Certificates */}

<MyCertificates/>

</div>

);

}