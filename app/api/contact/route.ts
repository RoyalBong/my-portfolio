import { apiError, apiOk, cleanString, isValidEmail } from "@/lib/api-response";

/**
 * Inquiry delivery layer via Resend.
 *
 * Sends contact form submissions to process.env.CONTACT_TO_EMAIL when
 * process.env.RESEND_API_KEY is configured. In development without env vars
 * it logs the inquiry and acknowledges without sending — the route never
 * crashes and always returns a 200 to the client.
 */
async function sendInquiry(payload: { name: string; email: string; message: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (process.env.NODE_ENV === "development" && (!apiKey || !toEmail)) {
    // No delivery provider configured yet — log and acknowledge without sending.
    console.log("[dev] contact inquiry (delivery not configured):", payload);
    return;
  }

  if (!apiKey || !toEmail) {
    console.error("[contact] missing delivery env vars; inquiry not sent:", payload);
    return;
  }

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: toEmail,
      subject: `New inquiry from ${payload.name}`,
      reply_to: payload.email,
      text: payload.message,
    }),
  });
}

export async function POST(request: Request) {
  let body: { name?: unknown; email?: unknown; message?: unknown };
  try {
    body = (await request.json()) as { name?: unknown; email?: unknown; message?: unknown };
  } catch {
    return apiError("Invalid JSON body.", 400);
  }

  const name = cleanString(body.name);
  const email = cleanString(body.email);
  const message = cleanString(body.message);

  if (!name) {
    return apiError("Name is required.", 400);
  }
  if (!isValidEmail(email)) {
    return apiError("A valid email address is required.", 400);
  }
  if (!message) {
    return apiError("Message is required.", 400);
  }

  try {
    await sendInquiry({ name, email, message });
  } catch {
    // Never fail the request on delivery issues — acknowledge receipt regardless.
    console.error("[contact] delivery failed:", { name, email });
  }

  return apiOk({ message: "Inquiry received." }, 200);
}
