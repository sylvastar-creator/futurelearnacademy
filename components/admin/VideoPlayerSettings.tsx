"use client";

interface Props{

settings:any;

onChange:(data:any)=>void;

}

export default function VideoPlayerSettings({

settings,

onChange,

}:Props){

function toggle(field:string){

onChange({

...settings,

[field]:!settings[field],

});

}

return(

<div className="bg-white rounded-xl shadow-lg p-6">

<h2 className="text-xl font-bold mb-6">

Player Settings

</h2>

<div className="space-y-5">

{[
["autoplay","Autoplay"],
["allowFullscreen","Fullscreen"],
["allowSpeedControl","Playback Speed"],
["allowPictureInPicture","Picture in Picture"],
["downloadable","Allow Download"],
["watermark","Enable Watermark"],
].map(([key,label])=>(

<div

key={key}

className="flex justify-between items-center border-b pb-4"

>

<span>{label}</span>

<input

type="checkbox"

checked={settings[key]}

onChange={()=>toggle(key)}

className="w-5 h-5"

/>

</div>

))}

</div>

</div>

);

}