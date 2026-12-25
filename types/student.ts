import { Timestamp } from "firebase/firestore";

export interface Student {

    id?: string;

    uid: string;

    admissionNo: string;

    fullName: string;

    email: string;

    mobile: string;

    photo: string;

    gender: string;

    dob?: Timestamp;

    address: string;

    city: string;

    state: string;

    country: string;

    pincode: string;

    parentName: string;

    parentMobile: string;

    occupation: string;

    qualification: string;

    enrolledCourses: number;

    completedCourses: number;

    certificates: number;

    badges: number;

    totalLearningHours: number;

    lastLogin?: Timestamp;

    status:
        | "Active"
        | "Inactive"
        | "Blocked";

    createdAt?: Timestamp;

    updatedAt?: Timestamp;

}