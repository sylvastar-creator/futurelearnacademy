import { NextRequest, NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import { FieldValue } from "firebase-admin/firestore";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const authorization = request.headers.get("authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Authentication token required." },
        { status: 401 }
      );
    }

    const token = authorization.substring(7);
    const decoded = await adminAuth.verifyIdToken(token);

    const userRef = adminDb.collection("users").doc(decoded.uid);
    const userSnapshot = await userRef.get();

    if (!userSnapshot.exists) {
      await userRef.create({
        uid: decoded.uid,
        email: decoded.email ?? "",
        name: decoded.name ?? "",
        role: "student",
        active: true,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });
    }

    const profileSnapshot = await userRef.get();
    const profile = profileSnapshot.data();

    if (!profile || profile.active === false || !profile.role) {
      return NextResponse.json(
        { error: "User account is inactive or unavailable." },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      profile: {
        uid: decoded.uid,
        email: decoded.email ?? "",
        name: profile.name ?? decoded.name ?? "",
        role: profile.role,
        active: profile.active !== false,
      },
    });
  } catch (error) {
    console.error("Profile API error:", error);

    return NextResponse.json(
      { error: "Unable to verify user profile." },
      { status: 401 }
    );
  }
}
