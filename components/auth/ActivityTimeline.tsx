"use client";

export default function ActivityTimeline({

activities,

}: any) {

return (

<div>

{activities?.map((a: any) => (

<div

key={a.id}

className="border-b py-2"

>

<strong>{a.action}</strong>

<p>{a.module}</p>

</div>

))}

</div>

);

}