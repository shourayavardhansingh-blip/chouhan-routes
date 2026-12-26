import { NextRequest, NextResponse } from "next/server";
import { createCheckoutSession, BookingCheckoutRequest } from "@/lib/payments";

export async function POST(request: NextRequest) {
  try {
    const body: BookingCheckoutRequest = await request.json();

    if (!body.tourId || !body.clientEmail || !body.totalAmount) {
      return NextResponse.json(
        { error: "Missing required booking fields" },
        { status: 400 }
      );
    }

    const session = await createCheckoutSession(body);
    return NextResponse.json(session);
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Internal server error" },
      { status: 500 }
    );
  }
}
