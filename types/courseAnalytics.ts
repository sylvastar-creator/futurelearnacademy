import { Timestamp } from "firebase/firestore";

export interface CourseAnalytics {

  id?: string;

  courseId: string;

  lessonId?: string;

  sectionId?: string;

  userId?: string;

  event:
    | "COURSE_VIEW"
    | "LESSON_VIEW"
    | "LESSON_COMPLETE"
    | "VIDEO_PLAY"
    | "VIDEO_PAUSE"
    | "VIDEO_END"
    | "QUIZ_COMPLETE"
    | "ASSIGNMENT_SUBMIT"
    | "COURSE_COMPLETE"
    | "CERTIFICATE_GENERATED";

  watchTime: number;

  completionPercentage: number;

  videoPosition: number;

  device?: string;

  browser?: string;

  operatingSystem?: string;

  ipAddress?: string;

  country?: string;

  city?: string;

  createdAt?: Timestamp;

}