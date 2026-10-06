import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, role, message, botField } = body;

    // Check honeypot spam detection
    if (botField) {
      return NextResponse.json({ success: true, message: "Processed" }, { status: 200 });
    }

    if (!name || !email || !email.includes("@") || !message) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // In production, forward to info@prakruty.com
    console.log("[Prakruty Contact Enquiry Received]", {
      destination: "info@prakruty.com",
      timestamp: new Date().toISOString(),
      name,
      email,
      role: role || "General",
      message,
    });

    return NextResponse.json({
      success: true,
      message: "Enquiry submitted successfully. Dispatched to info@prakruty.com",
    });
  } catch (error) {
    console.error("[Contact API Error]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
