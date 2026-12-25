"use client";

export default function UserStatus({

active,

}:any){

return(

<span

className={

active

?

"text-green-600"

:

"text-red-600"

}

>

{

active

?

"Active"

:

"Inactive"

}

</span>

);

}