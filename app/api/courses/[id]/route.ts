import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebaseAdminDb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function serialize(value: any): any {
  if (value == null) return value;
  if (typeof value.toDate === "function") return value.toDate().toISOString();
  if (Array.isArray(value)) return value.map(serialize);
  if (typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, serialize(item)])
    );
  }
  return value;
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const snapshot = await adminDb.collection("courses").doc(id).get();

    if (!snapshot.exists) {
      return NextResponse.json(
        { success: false, error: "Course not found." },
        { status: 404 }
      );
    }

    const course = snapshot.data()!;

    if (course.published !== true) {
      return NextResponse.json(
        { success: false, error: "Course not available." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      course: { id: snapshot.id, ...serialize(course) },
    });
  } catch (error) {
    console.error("Course details API error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to load course." },
      { status: 500 }
    );
  }
}
