"use client";

export default function UpcomingDeadlines(){

return(

<div className="bg-white rounded-xl shadow-lg p-8">

<h2 className="text-2xl font-bold mb-6">

Upcoming Deadlines

</h2>

<div className="space-y-5">

<div className="border-l-4 border-red-600 pl-4">

<p className="font-semibold">

Python Assignment

</p>

<p className="text-gray-500">

Due in 2 Days

</p>

</div>

<div className="border-l-4 border-orange-600 pl-4">

<p className="font-semibold">

AI Quiz

</p>

<p className="text-gray-500">

Due Tomorrow

</p>

</div>

<div className="border-l-4 border-green-600 pl-4">

<p className="font-semibold">

Machine Learning Project

</p>

<p className="text-gray-500">

Due Next Week

</p>

</div>

</div>

</div>

);

}