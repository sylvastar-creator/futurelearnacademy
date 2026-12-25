"use client";

interface Props{

student:any;

}

export default function LearningStatistics({

student,

}:Props){

const cards=[

{

title:"Courses",

value:student.enrolledCourses,

color:"bg-cyan-600",

},

{

title:"Completed",

value:student.completedCourses,

color:"bg-green-600",

},

{

title:"Certificates",

value:student.certificates,

color:"bg-purple-600",

},

{

title:"Badges",

value:student.badges,

color:"bg-orange-600",

},

{

title:"Learning Hours",

value:student.totalLearningHours,

color:"bg-red-600",

},

];

return(

<div className="grid grid-cols-5 gap-6">

{cards.map((card)=>(

<div

key={card.title}

className={`${card.color} rounded-xl p-6 text-white shadow-lg`}

>

<div className="text-sm">

{card.title}

</div>

<div className="text-4xl font-bold mt-4">

{card.value}

</div>

</div>

))}

</div>

);

}