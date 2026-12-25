"use client";

export default function QuestionNavigator({

questions,

current,

setCurrent,

answers,

review,

}:any){

return(

<div className="grid grid-cols-5 gap-3 mt-8">

{questions.map((q:any,index:number)=>(

<button

key={q.id}

onClick={()=>setCurrent(index)}

className={`

rounded-lg p-3

${
index===current

?"bg-blue-600 text-white"

:answers[q.id]

?"bg-green-500 text-white"

:review.includes(q.id)

?"bg-yellow-400"

:"bg-gray-200"

}

`}

>

{index+1}

</button>

))}

</div>

);

}