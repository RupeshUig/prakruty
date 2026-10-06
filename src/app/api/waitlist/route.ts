import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, role, farmDetails, botField } = body;

    // Check honeypot spam detection
    if (botField) {
      return NextResponse.json({ success: true, message: "Processed" }, { status: 200 });
    }

    if (!name || !email || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "Name and valid email are required" },
        { status: 400 }
      );
    }

    // In production, integrate with Resend / Formspree / Supabase / SMTP
    // Destination: info@prakruty.com
    console.log("[Prakruty Waitlist Registration]", {
      destination: "info@prakruty.com",
      timestamp: new Date().toISOString(),
      name,
      email,
      role,
      farmDetails: farmDetails || "Not specified",
    });

    return NextResponse.json({
      success: true,
      message: "Waitlist entry recorded. Confirmation directed to info@prakruty.com",
    });
  } catch (error) {
    console.error("[Waitlist API Error]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
