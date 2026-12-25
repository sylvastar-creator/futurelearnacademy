import { Timestamp } from "firebase/firestore";

export interface CourseDiscussion {
  id?: string;

  // Relationships
  courseId: string;
  sectionId: string;
  lessonId: string;

  // User
  userId: string;
  userName: string;
  userEmail?: string;
  userPhoto?: string;
  role: "student" | "teacher" | "admin";

  // Discussion
  title?: string;
  message: string;

  // Threading
  parentId?: string;
  rootId?: string;
  depth: number;

  // Status
  pinned: boolean;
  resolved: boolean;
  deleted: boolean;
  edited: boolean;

  // Moderation
  approved: boolean;
  approvedBy?: string;

  // Statistics
  likes: number;
  replies: number;
  views: number;

  // Attachments
  attachments?: string[];

  // Dates
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}