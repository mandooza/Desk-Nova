import { NextResponse } from "next/server";
export async function POST() {
  return NextResponse.json({
    message: "Checkout not configured yet. Add Stripe + PayPal logic here."
  });
}
