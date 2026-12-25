"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import { addQuestionBank } from "@/lib/firestore/questionBankService";

export default function AddQuestionBank() {

  const router = useRouter();

  const [form, setForm] = useState({

    subject: "",

    chapter: "",

    topic: "",

    difficulty: "Easy",

    question: "",

    optionA: "",

    optionB: "",

    optionC: "",

    optionD: "",

    answer: "A",

    explanation: "",

  });

  async function save() {

    await addQuestionBank(form);

    alert("Saved");

    router.push("/admin/question-bank");
  }

  return (

    <div className="max-w-4xl">

      <h1 className="text-3xl font-bold mb-8">
        Add Question
      </h1>

      <div className="bg-white shadow rounded-xl p-8 space-y-4">

        <input
          className="w-full border p-3 rounded"
          placeholder="Subject"
          onChange={(e)=>
            setForm({...form,subject:e.target.value})
          }
        />

        <input
          className="w-full border p-3 rounded"
          placeholder="Chapter"
          onChange={(e)=>
            setForm({...form,chapter:e.target.value})
          }
        />

        <input
          className="w-full border p-3 rounded"
          placeholder="Topic"
          onChange={(e)=>
            setForm({...form,topic:e.target.value})
          }
        />

        <textarea
          rows={4}
          className="w-full border p-3 rounded"
          placeholder="Question"
          onChange={(e)=>
            setForm({...form,question:e.target.value})
          }
        />

        <input className="w-full border p-3 rounded" placeholder="Option A"
          onChange={(e)=>setForm({...form,optionA:e.target.value})}
        />

        <input className="w-full border p-3 rounded" placeholder="Option B"
          onChange={(e)=>setForm({...form,optionB:e.target.value})}
        />

        <input className="w-full border p-3 rounded" placeholder="Option C"
          onChange={(e)=>setForm({...form,optionC:e.target.value})}
        />

        <input className="w-full border p-3 rounded" placeholder="Option D"
          onChange={(e)=>setForm({...form,optionD:e.target.value})}
        />

        <select
          className="w-full border p-3 rounded"
          onChange={(e)=>
            setForm({...form,answer:e.target.value})
          }
        >
          <option>A</option>
          <option>B</option>
          <option>C</option>
          <option>D</option>
        </select>

        <select
          className="w-full border p-3 rounded"
          onChange={(e)=>
            setForm({...form,difficulty:e.target.value})
          }
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <textarea
          rows={4}
          className="w-full border p-3 rounded"
          placeholder="Explanation"
          onChange={(e)=>
            setForm({...form,explanation:e.target.value})
          }
        />

        <button
          onClick={save}
          className="bg-green-600 text-white px-8 py-3 rounded"
        >
          Save Question
        </button>

      </div>

    </div>

  );

}