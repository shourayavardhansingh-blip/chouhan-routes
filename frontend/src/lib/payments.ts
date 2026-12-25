import { TravelCurrency } from "@/types/content";

export interface BookingCheckoutRequest {
  tourId: string;
  tourTitle: string;
  currency: TravelCurrency;
  totalAmount: number;
  depositAmount: number;
  guestCount: number;
  startDate: string;
  clientName: string;
  clientEmail: string;
}

export interface BookingCheckoutResponse {
  success: boolean;
  sessionId?: string;
  checkoutUrl?: string;
  bookingReference: string;
  message?: string;
}

/**
 * Creates a Stripe checkout session or simulated luxury deposit payment
 */
export async function createCheckoutSession(
  req: BookingCheckoutRequest
): Promise<BookingCheckoutResponse> {
  const reference = `CT-BK-${Math.floor(100000 + Math.random() * 900000)}`;

  // If Stripe secret key is available in environment
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (stripeKey && !stripeKey.includes("placeholder")) {
    try {
      // Production / Live Stripe flow can be wired here
    } catch (err: any) {
      console.error("Stripe Checkout Error:", err);
    }
  }

  // Graceful test / reservation response
  return {
    success: true,
    sessionId: `test_session_${reference}`,
    checkoutUrl: `/bespoke-planner?confirmed=${reference}`,
    bookingReference: reference,
    message: `Private itinerary reservation session initiated for ${req.tourTitle}.`,
  };
}
