"use client";

import Image from "next/image";

export default function ProfileAvatar({

photoURL,

name,

}:any){

return(

<div>

<Image

src={

photoURL ||

"/avatar.png"

}

alt={name}

width={50}

height={50}

className="rounded-full"

/>

</div>

);

}