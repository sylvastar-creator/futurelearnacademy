export interface Exam {
  id?: string;

  title: string;

  description: string;

  courseId: string;

  duration: number;

  totalMarks: number;

  passingMarks: number;

  totalQuestions: number;

  published: boolean;

  createdAt?: any;
}