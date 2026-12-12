import { NextRequest, NextResponse } from "next/server";
import { backendBaseUrl } from "@/lib/auth/session";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const userAgent = req.headers.get("user-agent") || "";

    const response = await fetch(`${backendBaseUrl()}/api/v1/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(userAgent ? { "user-agent": userAgent } : {}),
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return NextResponse.json(
        {
          message: data?.message || "Failed to submit inquiry",
          error: data?.error,
        },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error: any) {
    console.error("[Contact API Error]:", error);
    return NextResponse.json(
      { message: "Unable to process your inquiry right now." },
      { status: 500 }
    );
  }
}
