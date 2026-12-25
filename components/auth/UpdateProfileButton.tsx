"use client";

export default function UpdateProfileButton({

onClick,

}: any) {

return (

<button

onClick={onClick}

className="bg-cyan-600 text-white px-6 py-3 rounded-lg"

>

Update Profile

</button>

);

}