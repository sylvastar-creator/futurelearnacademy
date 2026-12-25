export interface UserProfile {
  uid: string;

  name: string;

  email: string;

  phone?: string;

  photoURL?: string;

  role:
    | "Admin"
    | "Instructor"
    | "Student";

  active: boolean;

  createdAt?: any;

  lastLogin?: any;
}