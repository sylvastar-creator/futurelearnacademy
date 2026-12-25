import { Timestamp } from "firebase/firestore";

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  instructor: string;
  duration: string;
  price: number;
  level: string;
  createdAt?: Timestamp;
}