"use client";

export default function DashboardWidgets(){

return(

<div className="grid grid-cols-4 gap-6">

<Card
title="Current Streak"
value="15 Days"
/>

<Card
title="Ranking"
value="#8"
/>

<Card
title="Average Score"
value="92%"
/>

<Card
title="Next Certificate"
value="1 Course"
/>

</div>

);

}

function Card({

title,

value,

}:{

title:string;

value:string;

}){

return(

<div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl text-white p-6">

<div className="text-sm">

{title}

</div>

<div className="text-3xl font-bold mt-4">

{value}

</div>

</div>

);

}