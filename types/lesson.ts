
import { Timestamp } from "firebase/firestore";

export interface Lesson {
  id?: string;
  courseId: string;

  title: string;
  description: string;
  videoUrl: string;
  pdfUrl: string;
  duration: string;
  order: number;
  freePreview: boolean;

  // Additional learning resources
  htmlUrl?: string;
  teacherGuideUrl?: string;

  completed?: boolean;
  watched?: boolean;
  watchTime?: number;

  notes?: string;
  assignmentId?: string;
  quizId?: string;
  resources?: string[];

  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}
