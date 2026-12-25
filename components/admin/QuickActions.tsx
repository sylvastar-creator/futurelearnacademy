"use client";

import Link from "next/link";

export default function QuestionCard({

question,

courseId,

lessonId,

quizId

}:any){

return(

<div className="bg-white rounded-xl shadow p-6">

<h2 className="font-bold">

Q{question.order}. {question.question}

</h2>

<div className="mt-4 space-y-1 text-gray-600">

<p>A. {question.optionA}</p>

<p>B. {question.optionB}</p>

<p>C. {question.optionC}</p>

<p>D. {question.optionD}</p>

</div>

<p className="mt-4 text-green-600">

Correct : {question.correctAnswer}

</p>

<Link

href={`/admin/questions/edit/${question.id}?courseId=${courseId}&lessonId=${lessonId}&quizId=${quizId}`}

className="inline-block mt-6 bg-cyan-600 text-white px-5 py-2 rounded-lg"

>

Edit

</Link>

</div>

);

}