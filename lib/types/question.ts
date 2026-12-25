export interface Question {
  id?: string;

  examId: string;

  question: string;

  optionA: string;

  optionB: string;

  optionC: string;

  optionD: string;

  correctAnswer: string;

  marks: number;

  image?: string;

  explanation?: string;

  difficulty?: "Easy" | "Medium" | "Hard";

  createdAt?: any;
}