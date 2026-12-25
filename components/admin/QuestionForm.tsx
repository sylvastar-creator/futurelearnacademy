"use client";

import { useState } from "react";

export default function QuestionForm({
  initialData = {},
  onSubmit,
}: any) {
  const [question, setQuestion] = useState(
    initialData.question || ""
  );

  const [option1, setOption1] = useState(
    initialData.options?.[0] || ""
  );

  const [option2, setOption2] = useState(
    initialData.options?.[1] || ""
  );

  const [option3, setOption3] = useState(
    initialData.options?.[2] || ""
  );

  const [option4, setOption4] = useState(
    initialData.options?.[3] || ""
  );

  const [answer, setAnswer] = useState(
    initialData.answer ?? 0
  );

  const [marks, setMarks] = useState(
    initialData.marks ?? 1
  );

  const [negativeMarks, setNegativeMarks] = useState(
    initialData.negativeMarks ?? 0
  );

  function submit(e: any) {
    e.preventDefault();

    onSubmit({
      question,
      options: [
        option1,
        option2,
        option3,
        option4,
      ],
      answer: Number(answer),
      marks: Number(marks),
      negativeMarks: Number(
        negativeMarks
      ),
    });
  }

  return (
    <form
      onSubmit={submit}
      className="bg-white rounded-xl shadow p-8 space-y-5"
    >
      <textarea
        placeholder="Question"
        value={question}
        onChange={(e) =>
          setQuestion(e.target.value)
        }
        className="w-full border p-3 rounded"
      />

      <input
        placeholder="Option A"
        value={option1}
        onChange={(e) =>
          setOption1(e.target.value)
        }
        className="w-full border p-3 rounded"
      />

      <input
        placeholder="Option B"
        value={option2}
        onChange={(e) =>
          setOption2(e.target.value)
        }
        className="w-full border p-3 rounded"
      />

      <input
        placeholder="Option C"
        value={option3}
        onChange={(e) =>
          setOption3(e.target.value)
        }
        className="w-full border p-3 rounded"
      />

      <input
        placeholder="Option D"
        value={option4}
        onChange={(e) =>
          setOption4(e.target.value)
        }
        className="w-full border p-3 rounded"
      />

      <div className="grid grid-cols-3 gap-4">

        <input
          type="number"
          placeholder="Correct Option (0-3)"
          value={answer}
          onChange={(e) =>
            setAnswer(Number(e.target.value))
          }
          className="border p-3 rounded"
        />

        <input
          type="number"
          placeholder="Marks"
          value={marks}
          onChange={(e) =>
            setMarks(Number(e.target.value))
          }
          className="border p-3 rounded"
        />

        <input
          type="number"
          placeholder="Negative Marks"
          value={negativeMarks}
          onChange={(e) =>
            setNegativeMarks(
              Number(e.target.value)
            )
          }
          className="border p-3 rounded"
        />

      </div>

      <button className="bg-cyan-600 text-white px-8 py-3 rounded-lg">
        Save Question
      </button>
    </form>
  );
}