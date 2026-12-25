import { Timestamp } from "firebase/firestore";

export interface Certificate {
  id?: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  courseId: string;
  courseName: string;
  certificateNo: string;
  percentage: number;
  issueDate: Timestamp;
  verificationCode: string;
  qrCode: string;
}