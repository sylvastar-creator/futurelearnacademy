import { Timestamp } from "firebase/firestore";

export interface ExamResult {
  id?: string;

  studentId: string;
  courseId: string;
  examId: string;

  score: number;
  totalMarks: number;
  percentage: number;

  passMarks: number;
  passed: boolean;

  answers?: Record<string, any>;

  // Compatibility with existing result records
  pass?: boolean;
  correct?: number;
  wrong?: number;
  unanswered?: number;

  submittedAt?: Timestamp;
}