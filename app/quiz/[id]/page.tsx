"use client";

import { useState } from "react";

const questions = [
  {
    question: "What does AI stand for?",
    options: [
      "Artificial Intelligence",
      "Automatic Internet",
      "Artificial Internet",
      "Advanced Interface"
    ],
    answer: 0
  },
  {
    question: "Python is...",
    options: [
      "Snake",
      "Programming Language",
      "Game",
      "Operating System"
    ],
    answer: 1
  },
  {
    question: "Linux is",
    options: [
      "Programming Language",
      "Database",
      "Operating System",
      "Browser"
    ],
    answer: 2
  }
];

export default function QuizPage() {

const [current,setCurrent]=useState(0);
const [score,setScore]=useState(0);
const [finished,setFinished]=useState(false);

const checkAnswer=(index:number)=>{

if(index===questions[current].answer){
setScore(score+1);
}

if(current+1<questions.length){
setCurrent(current+1);
}else{
setFinished(true);
}

}

if(finished){

return(

<div className="min-h-screen flex items-center justify-center bg-gray-100">

<div className="bg-white p-10 rounded-xl shadow-xl text-center">

<h1 className="text-4xl font-bold mb-5">
Quiz Completed
</h1>

<p className="text-2xl">

Your Score

<br/>

{score} / {questions.length}

</p>

<button
className="mt-8 px-8 py-3 bg-cyan-500 text-white rounded-lg"
onClick={()=>window.location.href="/certificate"}
>

Get Certificate

</button>

</div>

</div>

)

}

return(

<div className="max-w-3xl mx-auto p-10">

<h2 className="text-3xl font-bold mb-8">

Question {current+1}

</h2>

<p className="text-xl mb-10">

{questions[current].question}

</p>

<div className="space-y-5">

{questions[current].options.map((option,index)=>(

<button
key={index}
onClick={()=>checkAnswer(index)}
className="w-full border p-5 rounded-lg hover:bg-cyan-500 hover:text-white transition"
>

{option}

</button>

))}

</div>

</div>

)

}