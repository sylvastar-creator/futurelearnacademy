"use client";

interface Props{

  enabled:boolean;

  onChange:(value:boolean)=>void;

}

export default function VideoWatermark({

enabled,

onChange,

}:Props){

return(

<div className="bg-white rounded-xl shadow-lg p-6">

<h2 className="text-xl font-bold">

Video Protection

</h2>

<div className="mt-6 flex justify-between items-center">

<div>

<div className="font-semibold">

Enable Watermark

</div>

<div className="text-gray-500 text-sm">

Protect premium videos

</div>

</div>

<input

type="checkbox"

checked={enabled}

onChange={(e)=>onChange(e.target.checked)}

className="w-6 h-6"

/>

</div>

</div>

);

}