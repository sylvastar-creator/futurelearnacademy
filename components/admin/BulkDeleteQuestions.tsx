"use client";

export default function BulkDeleteQuestions({

count,

}:{

count:number;

}){

return(

<button

className="bg-red-600 text-white px-5 py-3 rounded-lg"

>

Delete Selected ({count})

</button>

);

}