"use client";

export default function ChangePasswordButton({

onClick,

}: any) {

return (

<button

onClick={onClick}

className="bg-red-600 text-white px-5 py-2 rounded"

>

Change Password

</button>

);

}