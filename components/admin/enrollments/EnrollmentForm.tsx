
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { getStudents } from "@/lib/firestore/studentService";
import { getCourses } from "@/lib/firestore/courseService";

import {
  createEnrollment,
  updateEnrollment,
} from "@/lib/firestore/enrollmentService";

import { Enrollment } from "@/types/enrollment";

interface Props {
  enrollment?: Enrollment;
}

export default function EnrollmentForm({ enrollment }: Props) {
  const router = useRouter();

  const [students, setStudents] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [studentId, setStudentId] = useState(enrollment?.studentId || "");
  const [courseId, setCourseId] = useState(enrollment?.courseId || "");

  const [status, setStatus] = useState<Enrollment["status"]>(
    enrollment?.status || "Active"
  );

  const [amountPaid, setAmountPaid] = useState(
    enrollment?.amountPaid ?? 0
  );

  const [paymentStatus, setPaymentStatus] = useState<
    Enrollment["paymentStatus"]
  >(enrollment?.paymentStatus || "Pending");

  const [expiryDate, setExpiryDate] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const [studentData, courseData] = await Promise.all([
          getStudents(),
          getCourses(),
        ]);

        setStudents(studentData);
        setCourses(courseData);

        if (enrollment?.expiryDate) {
          const date = enrollment.expiryDate?.toDate
            ? enrollment.expiryDate.toDate()
            : new Date(enrollment.expiryDate);

          if (!isNaN(date.getTime())) {
            setExpiryDate(date.toISOString().split("T")[0]);
          }
        }
      } catch (err) {
        console.error("Failed to load enrollment data:", err);
        setError("Unable to load students or courses.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [enrollment]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSaving(true);
    setError("");

    try {
      const student = students.find(
        (s) => (s.uid || s.id) === studentId
      );

      const course = courses.find(
        (c) => c.id === courseId
      );

      if (!student || !course) {
        throw new Error("Please select a valid student and course.");
      }

      const data: Enrollment = {
        studentId,
        studentName: student.fullName || "",
        studentEmail: student.email || "",
        courseId,
        courseTitle: course.title || "Untitled Course",
        status,
        progress: enrollment?.progress ?? 0,
        completedLessons: enrollment?.completedLessons ?? 0,
        totalLessons: enrollment?.totalLessons ?? 0,
        completedAssignments: enrollment?.completedAssignments ?? 0,
        totalAssignments: enrollment?.totalAssignments ?? 0,
        completedQuizzes: enrollment?.completedQuizzes ?? 0,
        totalQuizzes: enrollment?.totalQuizzes ?? 0,
        certificateIssued: enrollment?.certificateIssued ?? false,
        amountPaid: Number(amountPaid),
        paymentStatus,
        ...(expiryDate
          ? { expiryDate: new Date(`${expiryDate}T23:59:59`) }
          : {}),
      };

      if (enrollment?.id) {
        await updateEnrollment(enrollment.id, data);
      } else {
        await createEnrollment(data);
      }

      router.push("/admin/enrollments");
      router.refresh();
    } catch (err) {
      console.error("Enrollment save failed:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save enrollment."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="p-6">Loading students and courses...</div>;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6 space-y-6"
    >
      <div>
        <h2 className="text-xl font-semibold">
          {enrollment ? "Update Enrollment" : "Student Course Enrollment"}
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Select a student, course and enrollment details.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block font-medium mb-2">
            Select Student
          </label>

          <select
            required
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option value="">Choose Student</option>

            {students.map((student) => (
              <option
                key={student.uid || student.id}
                value={student.uid || student.id}
              >
                {student.fullName} — {student.admissionNo || student.email}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Select Course
          </label>

          <select
            required
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option value="">Choose Course</option>

            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title || "Untitled Course"}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Enrollment Status
          </label>

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as Enrollment["status"])
            }
            className="w-full border rounded-lg p-3"
          >
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Expired">Expired</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Amount Paid
          </label>

          <input
            type="number"
            min="0"
            step="0.01"
            value={amountPaid}
            onChange={(e) => setAmountPaid(Number(e.target.value))}
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Payment Status
          </label>

          <select
            value={paymentStatus}
            onChange={(e) =>
              setPaymentStatus(
                e.target.value as Enrollment["paymentStatus"]
              )
            }
            className="w-full border rounded-lg p-3"
          >
            <option value="Pending">Pending</option>
            <option value="Paid">Paid</option>
            <option value="Refunded">Refunded</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Expiry Date
          </label>

          <input
            type="date"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            className="w-full border rounded-lg p-3"
          />
        </div>
      </div>

      {error && (
        <p className="text-red-600 text-sm">{error}</p>
      )}

      <div className="flex justify-end gap-3 border-t pt-5">
        <button
          type="button"
          onClick={() => router.back()}
          disabled={saving}
          className="px-5 py-3 border rounded-lg"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving || students.length === 0 || courses.length === 0}
          className="px-6 py-3 bg-cyan-600 text-white rounded-lg font-semibold disabled:opacity-50"
        >
          {saving
            ? "Saving..."
            : enrollment
              ? "Update Enrollment"
              : "Create Enrollment"}
        </button>
      </div>
    </form>
  );
}
