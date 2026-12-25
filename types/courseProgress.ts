import { Timestamp } from "firebase/firestore";

export interface CourseProgress {

  id?: string;

  userId: string;

  courseId: string;

  sectionId: string;

  lessonId: string;

  completed: boolean;

  completionPercentage: number;

  lastVideoPosition: number;

  totalWatchTime: number;

  lastAccessedAt?: Timestamp;

  completedAt?: Timestamp;

  createdAt?: Timestamp;

  updatedAt?: Timestamp;

}