export interface Enrollment {
  id?: string;

  uid?: string;
  studentId: string;

  studentName: string;
  studentEmail: string;

  courseId: string;
  courseTitle: string;

  instructorId?: string;
  instructorName?: string;

  categoryId?: string;
  categoryName?: string;

  enrolledOn?: any;
  expiryDate?: any;

  status: "Active" | "Completed" | "Expired" | "Cancelled";

  progress: number;
  completedLessons: number;
  totalLessons: number;

  completedAssignments: number;
  totalAssignments: number;

  completedQuizzes: number;
  totalQuizzes: number;

  certificateIssued: boolean;
  certificateId?: string;

  amountPaid: number;
  paymentStatus: "Paid" | "Pending" | "Refunded" | "NotRequired";

  enrollmentType?: "FreeSpecialOffer" | "Paid";
  couponCode?: string;
  discount?: number;
  enrolledBy?: string;
  remarks?: string;

  createdAt?: any;
  updatedAt?: any;
}
