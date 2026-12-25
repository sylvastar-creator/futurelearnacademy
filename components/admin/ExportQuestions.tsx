"use client";

import * as XLSX from "xlsx";

export default function ExportQuestions({
  questions,
}: {
  questions: any[];
}) {

  function exportExcel() {

    const sheet =
      XLSX.utils.json_to_sheet(questions);

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      sheet,
      "Question Bank"
    );

    XLSX.writeFile(
      workbook,
      "QuestionBank.xlsx"
    );

  }

  return (

    <button
      onClick={exportExcel}
      className="bg-green-600 text-white px-5 py-3 rounded-lg"
    >

      Export Excel

    </button>

  );

}