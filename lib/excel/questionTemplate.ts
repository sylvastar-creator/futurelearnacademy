import * as XLSX from "xlsx";

export function downloadQuestionTemplate() {
  const rows = [
    {
      Subject: "Physics",
      Chapter: "Electric Charges",
      Topic: "Coulomb Law",
      Difficulty: "Easy",
      Question: "SI Unit of Charge?",
      OptionA: "Newton",
      OptionB: "Coulomb",
      OptionC: "Volt",
      OptionD: "Ampere",
      Answer: "B",
      Explanation: "Charge is measured in Coulomb.",
      Marks: 1,
      Negative: 0,
    },
  ];

  const sheet = XLSX.utils.json_to_sheet(rows);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    sheet,
    "Questions"
  );

  XLSX.writeFile(
    workbook,
    "Question_Template.xlsx"
  );
}