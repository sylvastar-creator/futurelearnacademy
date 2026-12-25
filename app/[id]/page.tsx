"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";

import { getQuestions } from "@/lib/firestore/questionService";

export default function ExamPage() {

    const params = useParams();

    const examId = params.id as string;

    const [questions,setQuestions]=useState<any[]>([]);

    const [current,setCurrent]=useState(0);

    const [answers,setAnswers]=useState<any>({});

    const [review,setReview]=useState<string[]>([]);

    const [time,setTime]=useState(3600);

    useEffect(()=>{

        loadQuestions();

    },[]);

    async function loadQuestions(){

        const q=await getQuestions(examId);

        setQuestions(q);

    }

    useEffect(()=>{

        const timer=setInterval(()=>{

            setTime((t)=>{

                if(t<=1){

                    clearInterval(timer);

                    submitExam();

                    return 0;

                }

                return t-1;

            });

        },1000);

        return ()=>clearInterval(timer);

    },[]);

    function choose(option:string){

        setAnswers({

            ...answers,

            [questions[current].id]:option

        });

    }

    function markReview(){

        const id=questions[current].id;

        if(review.includes(id))

            setReview(review.filter(x=>x!==id));

        else

            setReview([...review,id]);

    }

    function submitExam(){

        alert("Exam Submitted");

    }

    if(questions.length===0)

        return <div className="p-10">Loading...</div>;

    const q=questions[current];

    return(

<div className="max-w-5xl mx-auto p-8">

<div className="flex justify-between">

<h1 className="text-3xl font-bold">

Online Examination

</h1>

<div className="text-red-600 font-bold text-xl">

{Math.floor(time/60)} : {(time%60).toString().padStart(2,"0")}

</div>

</div>

<div className="mt-8 bg-white shadow rounded-xl p-8">

<h2 className="text-xl font-bold">

Q{current+1}. {q.question}

</h2>

<div className="space-y-4 mt-8">

{["A","B","C","D"].map((op)=>{

const value=q["option"+op];

return(

<label
key={op}
className="block border rounded-lg p-4 cursor-pointer hover:bg-cyan-50">

<input

type="radio"

name="answer"

checked={answers[q.id]===op}

onChange={()=>choose(op)}

className="mr-4"

/>

{value}

</label>

);

})}

</div>

<div className="flex gap-4 mt-10">

<button

onClick={()=>setCurrent(Math.max(current-1,0))}

className="bg-gray-600 text-white px-6 py-3 rounded">

Previous

</button>

<button

onClick={()=>setCurrent(Math.min(current+1,questions.length-1))}

className="bg-cyan-600 text-white px-6 py-3 rounded">

Next

</button>

<button

onClick={markReview}

className="bg-yellow-500 text-white px-6 py-3 rounded">

Mark Review

</button>

<button

onClick={submitExam}

className="bg-green-600 text-white px-6 py-3 rounded">

Submit Exam

</button>

</div>

</div>

</div>

);

}