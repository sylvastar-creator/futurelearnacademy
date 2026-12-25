"use client";

export default function UserBadge({

role,

}:any){

return(

<span

className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-700 text-sm"

>

{role}

</span>

);

}