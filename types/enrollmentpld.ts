import { Timestamp } from "firebase/firestore";

export interface Enrollment {
  id?: string;
  uid: string;
  courseId: string;
  enrolledAt?: Timestamp;
}