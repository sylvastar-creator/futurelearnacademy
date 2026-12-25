import { Timestamp } from "firebase/firestore";

export interface Progress {
  id?: string;
  uid: string;
  courseId: string;
  lessonId: string;
  completed: boolean;
  watchTime: number;
  percentage: number;
  updatedAt?: Timestamp;
}