import { NextResponse } from "next/server";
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

export async function GET() {
  try {
    const snapshot = await adminDb.collection("courses")
      .where("published", "==", true)
      .get();

    const courses = snapshot.docs.map((item) => ({
      id: item.id,
      ...serialize(item.data()),
    }));

    return NextResponse.json({ success: true, courses });
  } catch (error) {
    console.error("Public courses API error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to load courses." },
      { status: 500 }
    );
  }
}

