"use client";

interface Props{

amount:number;

status:string;

coupon?:string;

discount?:number;

}

export default function EnrollmentPayments({

amount,

status,

coupon,

discount,

}:Props){

return(

<div className="bg-white rounded-xl shadow-lg p-6">

<h2 className="text-2xl font-bold mb-6">

Payment Details

</h2>

<div className="space-y-4">

<Row title="Amount" value={`₹ ${amount}`} />

<Row title="Status" value={status} />

<Row title="Coupon" value={coupon || "-"} />

<Row title="Discount" value={`${discount || 0}%`} />

</div>

</div>

);

}

function Row({

title,

value,

}:{

title:string;

value:any;

}){

return(

<div className="flex justify-between border-b pb-3">

<span className="text-gray-500">

{title}

</span>

<span className="font-semibold">

{value}

</span>

</div>

);

}