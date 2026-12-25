import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";

export const runtime = "nodejs";

async function authenticate(request: NextRequest) {
  const authorization = request.headers.get("authorization");

  if (!authorization?.startsWith("Bearer ")) {
    throw new Error("AUTH_REQUIRED");
  }

  return adminAuth.verifyIdToken(authorization.substring(7));
}

export async function POST(request: NextRequest) {
  try {
    const decoded = await authenticate(request);
    const body = await request.json();
    const courseId = String(body.courseId || "").trim();

    if (!courseId) {
      return NextResponse.json(
        { error: "Course ID is required." },
        { status: 400 }
      );
    }

    const userRef = adminDb.collection("users").doc(decoded.uid);
    const userSnapshot = await userRef.get();

    if (!userSnapshot.exists) {
      return NextResponse.json(
        { error: "Student profile not found." },
        { status: 403 }
      );
    }

    const profile = userSnapshot.data()!;

    if (profile.active === false || !profile.role) {
      return NextResponse.json(
        { error: "Account is inactive." },
        { status: 403 }
      );
    }

    const role = String(profile.role).toLowerCase();

    if (role !== "student" && role !== "admin") {
      return NextResponse.json(
        { error: "Only students can enrol." },
        { status: 403 }
      );
    }

    const courseRef = adminDb.collection("courses").doc(courseId);
    const courseSnapshot = await courseRef.get();

    if (!courseSnapshot.exists) {
      return NextResponse.json(
        { error: "Course not found." },
        { status: 404 }
      );
    }

    const course = courseSnapshot.data()!;

    if (course.published !== true) {
      return NextResponse.json(
        { error: "This course is not currently available." },
        { status: 403 }
      );
    }

    // Support both historical enrolment field formats.
    const enrollments = adminDb.collection("enrollments");

    const [uidMatches, studentIdMatches] = await Promise.all([
      enrollments.where("uid", "==", decoded.uid)
        .where("courseId", "==", courseId).get(),

      enrollments.where("studentId", "==", decoded.uid)
        .where("courseId", "==", courseId).get(),
    ]);

    const existing = [...uidMatches.docs, ...studentIdMatches.docs]
      .find(doc => {
        const status = String(doc.data().status || "Active").toLowerCase();
        return status === "active" || status === "completed";
      });

    if (existing) {
      return NextResponse.json({
        success: true,
        alreadyEnrolled: true,
        enrollmentId: existing.id,
        message: "You are already enrolled in this course.",
      });
    }

    // Deterministic ID prevents simultaneous duplicate enrolments.
    const enrollmentId = `${decoded.uid}_${courseId}`;
    const enrollmentRef = enrollments.doc(enrollmentId);

    const result = await adminDb.runTransaction(async transaction => {
      const current = await transaction.get(enrollmentRef);

      if (current.exists) {
        return { created: false };
      }

      const lessonsSnapshot = await courseRef.collection("lessons").get();

      transaction.create(enrollmentRef, {
        uid: decoded.uid,
        studentId: decoded.uid,
        studentName: profile.name || decoded.name || "",
        studentEmail: decoded.email || profile.email || "",
        courseId,
        courseTitle: course.title || "Untitled Course",
        instructorName: course.instructor || "",
        status: "Active",
        progress: 0,
        completedLessons: 0,
        totalLessons: lessonsSnapshot.size,
        completedAssignments: 0,
        totalAssignments: 0,
        completedQuizzes: 0,
        totalQuizzes: 0,
        certificateIssued: false,
        amountPaid: 0,
        paymentStatus: "NotRequired",
        enrollmentType: "FreeSpecialOffer",
        remarks: "Free student special offer. Certificate is a separate paid service.",
        enrolledOn: FieldValue.serverTimestamp(),
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });

      return { created: true };
    });

    return NextResponse.json({
      success: true,
      alreadyEnrolled: !result.created,
      enrollmentId,
      message: result.created
        ? "Successfully enrolled through the free student offer."
        : "You are already enrolled in this course.",
    });

  } catch (error) {
    if (error instanceof Error && error.message === "AUTH_REQUIRED") {
      return NextResponse.json(
        { error: "Please log in to enrol." },
        { status: 401 }
      );
    }

    console.error("Enrolment API error:", error);

    return NextResponse.json(
      { error: "Unable to complete enrolment." },
      { status: 500 }
    );
  }
}
