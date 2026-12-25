"use client";

import * as XLSX from "xlsx";

import { addQuestionBank } from "@/lib/firestore/questionBankService";

export default function ImportQuestions() {

  async function upload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {

    const file = e.target.files?.[0];

    if (!file) return;

    const data = await file.arrayBuffer();

    const workbook = XLSX.read(data);

    const sheet =
      workbook.Sheets[workbook.SheetNames[0]];

    const rows: any[] =
      XLSX.utils.sheet_to_json(sheet);

    for (const row of rows) {

      await addQuestionBank({

        subject: row.Subject,

        chapter: row.Chapter,

        topic: row.Topic,

        difficulty: row.Difficulty,

        question: row.Question,

        optionA: row.OptionA,

        optionB: row.OptionB,

        optionC: row.OptionC,

        optionD: row.OptionD,

        answer: row.Answer,

        explanation: row.Explanation,

        marks: row.Marks,

        negative: row.Negative,

      });

    }

    alert("Questions Imported");

  }

  return (

    <div>

      <input
        type="file"
        accept=".xlsx"
        onChange={upload}
      />

    </div>

  );

}