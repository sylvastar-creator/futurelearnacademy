"use client";

export default function AccountStatusCard({

active,

verified,

}: any) {

return (

<div className="bg-white rounded-xl shadow p-5">

<p>

Status:

{active ? " Active" : " Inactive"}

</p>

<p>

Email:

{verified ? " Verified" : " Not Verified"}

</p>

</div>

);

}