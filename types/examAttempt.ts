import { Timestamp } from "firebase/firestore";

export interface ExamAttempt {
  id?: string;

  studentId: string;

  courseId: string;

  examId: string;

  answers: Record<string, string>;

  score: number;

  status: "Started" | "Submitted";

  startedAt?: Timestamp;

  submittedAt?: Timestamp;

  durationTaken: number;
}