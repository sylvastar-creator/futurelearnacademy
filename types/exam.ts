import { Timestamp } from "firebase/firestore";

export interface Exam {
  id?: string;

  courseId: string;

  title: string;

  description: string;

  duration: number; // minutes

  totalMarks: number;

  passMarks: number;

  instructions: string;

  shuffleQuestions: boolean;

  showResultImmediately: boolean;

  published: boolean;

  createdAt?: Timestamp;

  updatedAt?: Timestamp;
}