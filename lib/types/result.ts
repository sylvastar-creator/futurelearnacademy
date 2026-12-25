export interface Result {

  id?: string;

  studentId: string;

  examId: string;

  score: number;

  totalMarks: number;

  percentage: number;

  passed: boolean;

  submittedAt?: any;
}