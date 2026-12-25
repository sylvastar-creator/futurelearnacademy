import { Timestamp } from "firebase/firestore";

export type CourseStatus =
  | "Draft"
  | "Review"
  | "Approved"
  | "Published"
  | "Archived"
  | "Unpublished";

export interface CourseWorkflow {

  id?: string;

  courseId: string;

  status: CourseStatus;

  submittedBy: string;

  reviewedBy?: string;

  publishedBy?: string;

  comments?: string;

  publishDate?: Timestamp;

  archiveDate?: Timestamp;

  scheduledPublish?: Timestamp;

  scheduledUnpublish?: Timestamp;

  version:number;

  createdAt?:Timestamp;

  updatedAt?:Timestamp;

}