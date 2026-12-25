import { Timestamp } from "firebase/firestore";

export interface Question {
  id?: string;

  examId: string;

  question: string;

  optionA: string;

  optionB: string;

  optionC: string;

  optionD: string;

  correctAnswer: "A" | "B" | "C" | "D";

  marks: number;

  difficulty: "Easy" | "Medium" | "Hard";

  image?: string;

  explanation?: string;

  createdAt?: Timestamp;
}