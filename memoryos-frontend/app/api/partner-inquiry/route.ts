import { NextRequest, NextResponse } from "next/server";
import { sendEarlyAccessConfirmationEmail } from "@/lib/email-service";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const workEmail = body?.workEmail?.trim();
    const firstName = body?.firstName?.trim() || "";
    const lastName = body?.lastName?.trim() || "";
    const organization = body?.organization?.trim() || "";
    const website = body?.website?.trim() || "";
    const details = body?.details?.trim() || "";

    if (!workEmail || !workEmail.includes("@")) {
      return NextResponse.json(
        { success: false, error: "A valid work email address is required." },
        { status: 400 },
      );
    }

    const fullName = [firstName, lastName].filter(Boolean).join(" ");
    const result = await sendEarlyAccessConfirmationEmail({
      email: workEmail,
      name: fullName || organization || undefined,
      provider: "partner_inquiry",
    });

    const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const posthogHost =
      process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
    if (posthogKey) {
      try {
        await fetch(`${posthogHost}/capture/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            api_key: posthogKey,
            event: "partner_inquiry_submitted",
            distinct_id: workEmail,
            properties: {
              workEmail,
              firstName: firstName || undefined,
              lastName: lastName || undefined,
              organization: organization || undefined,
              website: website || undefined,
              hasDetails: Boolean(details),
              timestamp: new Date().toISOString(),
            },
          }),
        });
      } catch (err) {
        console.warn("[PostHog Partner Inquiry Error]", err);
      }
    }

    console.info("[HOROS Partner Inquiry]", {
      workEmail,
      fullName,
      organization,
      website,
      detailsLength: details.length,
      delivered: !result.simulated,
    });

    return NextResponse.json({
      success: true,
      delivered: !result.simulated,
      messageId: result.messageId,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Failed to submit inquiry.";
    console.error("[Partner Inquiry Error]", error);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
